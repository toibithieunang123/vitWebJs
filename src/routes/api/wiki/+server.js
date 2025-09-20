/** @type {import('./$types').RequestHandler} */
import sql from '$lib/db';


const emojiMap = {
  ':bread:': '🍞',
  ':apple:': '🍎',
  ':heart:': '❤️',
  ':smile:': '😄'

};

export async function POST({ request }) {
  const { command, args } = await request.json();

  if (command === "get_items") {
    let data = await sql`SELECT * FROM items`;

    for (let i = 0; i < data.length; i++) {
      const row = data[i];


      const effects = await sql`
        SELECT name, value FROM item_effects WHERE item_id = ${row.id}
      `;

      
      if (row.icon && emojiMap[row.icon]) {
        row.icon = emojiMap[row.icon];
      }

    
      for (let e of effects) {
        if (e.name && emojiMap[e.name]) {
          e.name = emojiMap[e.name];
        }
      }

      row.effects = effects;
    }

    return new Response(JSON.stringify({ result: data }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  }

  return new Response(JSON.stringify({ error: "Unknown command" }), {
    status: 400,
    headers: { "Content-Type": "application/json" }
  });
}
