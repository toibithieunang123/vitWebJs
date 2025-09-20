import { checkApiKey } from "$lib/apiAuth";
import sql from "$lib/db.js";

export async function GET({ request }) {
  const auth = await checkApiKey(request);
  if (auth instanceof Response) return auth;

  const { guild_id } = auth;

  const rows = await sql`
    SELECT coins FROM guilds WHERE id = ${guild_id} LIMIT 1
  `;

  const fund = rows.length > 0 ? rows[0].coins : 0;

  return new Response(JSON.stringify({ fund }), {
    headers: { "Content-Type": "application/json" },
    status: 200
  });
}

export async function POST({ request }) {
  const auth = await checkApiKey(request);
  if (auth instanceof Response) return auth;

  const { guild_id } = auth;
  const body = await request.json();
  console.log("body", body)
  const { user_id, amount } = body;

  if (!user_id || !amount || isNaN(amount) || amount <= 0) {
    return new Response(JSON.stringify({ error: "Invalid request body" }), {
      status: 400
    });
  }

  // check guild fund
  const rows = await sql`
    SELECT coins FROM guilds WHERE id = ${guild_id} LIMIT 1
  `;
  const fund = rows.length > 0 ? rows[0].coins : 0;

  if (fund < amount) {
    return new Response(JSON.stringify({ error: "Not enough in fund" }), {
      status: 400
    });
  }

  
  // check if user exists
  const userRows = await sql`
    SELECT coins FROM users WHERE id = ${user_id} LIMIT 1
  `;

  
  if (userRows.length === 0) {
    return new Response(JSON.stringify({ error: `User ${user_id} does not exist` }), {
      status: 404
    });
  }

  const newUserBalance = userRows[0].coins + amount;
  const newFund = fund - amount;

  
  await sql`
    UPDATE users SET coins = ${newUserBalance} WHERE id = ${user_id}
  `;
  await sql`
    UPDATE guilds SET coins = ${newFund} WHERE id = ${guild_id}
  `;

  return new Response(JSON.stringify({
    message: `${amount} coins sent to user ${user_id}`,
    fund: newFund,
    receiver: { user_id, balance: newUserBalance }
  }), {
    headers: { "Content-Type": "application/json" },
    status: 200
  });
}
