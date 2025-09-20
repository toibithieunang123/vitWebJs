import sql from "$lib/db.js";


/** @type {import('./$types').RequestHandler} */
export async function GET({ request, locals }) {
  // Fetch all trades with item info
  const trades = await sql`
    SELECT trades.*, items.* 
    FROM trades 
    INNER JOIN items ON trades.item_id = items.id
  `;

  // Convert numeric strings to numbers safely
  const processedTrades = trades.map(row => ({
    ...row,
    price: Number(row.price),
    quantity: Number(row.quantity),
    stock: Number(row.stock)
  }));

  return new Response(JSON.stringify({ result: processedTrades }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}

/** @type {import('./$types').RequestHandler} */
export async function POST({ request, locals }) {
  const session = await locals.auth?.();
  if (!session?.user?.id) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const userId = session.user.id;
  const { command, args } = await request.json();
  const { item_id, buy_amount, trade_id } = args;

  // Fetch trade and user info
  const tradeRows = await sql`SELECT * FROM trades WHERE id = ${trade_id}`;
  const trade = tradeRows[0];
  if (!trade) return new Response(JSON.stringify({ error: "Trade not found" }), { status: 404 });

  const userRows = await sql`SELECT * FROM users WHERE id = ${userId}`;
  const buyer = userRows[0];
  if (!buyer) return new Response(JSON.stringify({ error: "User not found" }), { status: 404 });

  const offererRows = await sql`SELECT * FROM users WHERE id = ${trade.offerer_id}`;
  const seller = offererRows[0];
  if (!seller) return new Response(JSON.stringify({ error: "Offerer not found" }), { status: 404 });

  const totalPrice = Number(trade.price) * buy_amount;
  if (totalPrice > Number(buyer.coins)) {
    return new Response(JSON.stringify({ error: "Not enough money" }), { status: 400 });
  }

  // Wrap updates in a transaction to prevent inconsistent state
  await sql.begin(async sql => {
    // Deduct coins from buyer
    await sql`UPDATE users SET coins = ${Number(buyer.coins) - totalPrice} WHERE id = ${userId}`;

    // Update buyer inventory (insert if not exist)
    const invRows = await sql`SELECT * FROM inventory WHERE id = ${userId} AND item_id = ${item_id}`;
    if (invRows.length > 0) {
      await sql`UPDATE inventory SET quantity = quantity + ${buy_amount} WHERE id = ${userId} AND item_id = ${item_id}`;
    } else {
      await sql`INSERT INTO inventory (id, item_id, quantity) VALUES (${userId}, ${item_id}, ${buy_amount})`;
    }


    await sql`UPDATE users SET coins = ${Number(seller.coins) + totalPrice} WHERE id = ${seller.id}`;

    const remainingQuantity = Number(trade.quantity) - buy_amount;
    if (remainingQuantity <= 0) {
      await sql`DELETE FROM trades WHERE id = ${trade_id}`;
    } else {
      await sql`UPDATE trades SET quantity = ${remainingQuantity} WHERE id = ${trade_id}`;
    }
  });

  return new Response(JSON.stringify({ result: "Successfully bought item" }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}
