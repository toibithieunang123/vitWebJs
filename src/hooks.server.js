import { SvelteKitAuth } from "@auth/sveltekit";
import Discord from "@auth/core/providers/discord";
import { AUTH_DISCORD_ID, AUTH_DISCORD_SECRET } from "$env/static/private";
import { authSessionExtender } from "$lib/authSessionExtender.js";
import { rateLimit } from "$lib/rateLimiter.js";
import { sequence } from "@sveltejs/kit/hooks";

// --- Rate limiter for /api routes ---
const rateLimitHandle = async ({ event, resolve }) => {
  if (event.url.pathname.startsWith("/api")) {
    const key =
      event.request.headers.get("authorization") ||
      event.getClientAddress() ||
      "anon";

    if (!rateLimit(key, 100, 1000)) {
      return new Response(JSON.stringify({ error: "Too many requests" }), {
        status: 429,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
  return resolve(event);
};

// --- SvelteKitAuth setup ---
const svelteKitAuth = SvelteKitAuth({
  providers: [
    Discord({
      clientId: AUTH_DISCORD_ID,
      clientSecret: AUTH_DISCORD_SECRET
    })
  ],
  ...authSessionExtender,
  trustHost: true
});

// --- Protect only specific routes ---
const protectedPrefixes = ["/admin", "/dashboard", "/profile"]; // add your private routes here

const customHandle = async ({ event, resolve }) => {
  const path = event.url.pathname;

  // Never protect API routes
  if (path.startsWith("/api")) {
    return resolve(event);
  }

  // Only protect specific private routes
  if (protectedPrefixes.some(prefix => path.startsWith(prefix))) {
    const session = await event.locals.auth?.();
    if (!session || !session.user) {
      return new Response("You must sign in to view this page.", { status: 401 });
    }
  }

  return resolve(event);
};

// --- Optional: skip auth plugin entirely for API routes (for performance) ---
const skipApiAuth = async ({ event, resolve }) => {
  if (event.url.pathname.startsWith("/api")) {
    return resolve(event);
  }
  return resolve(event);
};

// --- Final handle sequence ---
export const handle = sequence(
  skipApiAuth,              // optional, skips auth plugin on /api/*
  rateLimitHandle,          // applies to /api/*
  svelteKitAuth.handle,     // sets up auth
  customHandle              // protects private pages
);
