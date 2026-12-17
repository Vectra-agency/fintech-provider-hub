/**
 * POST /api/lead — Vercel Function (Edge runtime, bundled by Vercel with all imports): the calculator's
 * request → the team's Telegram group. Logic and settings: src/server/lead.ts.
 */
import { handleLead } from '../src/server/lead';

export const config = { runtime: 'edge' };

export default function handler(request: Request): Promise<Response> {
  return handleLead({
    request,
    env: {
      TG_BOT_TOKEN: process.env.TG_BOT_TOKEN,
      TG_CHAT_ID: process.env.TG_CHAT_ID,
      LEAD_WEBHOOK_URL: process.env.LEAD_WEBHOOK_URL,
    },
  });
}
