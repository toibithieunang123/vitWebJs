import bot, { botReady } from '$lib/discordClient.js';


export async function POST({ request, locals }) {
  await botReady;

  const session = await locals.auth?.();
  const userId = session?.user?.id;

  if (!userId) {
    return new Response(JSON.stringify({ error: 'Not authenticated' }), {
      status: 401
    });
  }

  const { serverId } = await request.json();

  if (!serverId) {
    return new Response(JSON.stringify({ error: 'Missing serverId' }), {
      status: 400
    });
  }

  const result = await new Promise((resolve) => {
    bot.emit('check_owner', {
      guild_id: serverId,
      user_id: userId,
      respond: resolve
    });
  });

  if (!result.ok) {
    console.log("ERROR", result.error)
    return new Response(JSON.stringify({ error: result.error }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  return new Response(JSON.stringify({ apiKey: result.apiKey }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
