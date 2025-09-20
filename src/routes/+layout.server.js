// import bot, {botReady} from '$lib/discordClient.js';

export const load = async (event) => {
  // await botReady
  

    //console.log(event);
    
    return {
      session: await event.locals.auth(),
    };
  };