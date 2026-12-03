// POST /functions/v1/analyze-health
// Body: { payload: <aiPayload()>, coachStyle?: 'buddy'|'sergeant'|'scientist' }
// Auth: Supabase user JWT (verify_jwt is on by default for Edge Functions).
// Callers on the paid plan (web, or x-forge-paid: 1) must be Pro.
import { z } from 'zod';

import { completeJson } from '../_shared/ai.ts';
import { getCaller, json, preflight } from '../_shared/plan.ts';
import { healthCoachPrompt } from '../_shared/prompts.ts';
import { healthCoachResultSchema, healthPayloadSchema } from '../_shared/schemas.ts';

const bodySchema = z.object({
  payload: healthPayloadSchema,
  coachStyle: z.enum(['buddy', 'sergeant', 'scientist']).default('buddy'),
  coachName: z
    .string()
    .max(20)
    .regex(/^[\p{L}\p{N} .'-]*$/u)
    .optional(),
});

Deno.serve(async (req) => {
  const pre = preflight(req);
  if (pre) return pre;
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  // Paid plan: the AI coach is a Pro feature. Older app builds keep it free.
  const paid =
    req.headers.get('x-forge-platform') === 'web' || req.headers.get('x-forge-paid') === '1';
  if (paid) {
    const caller = await getCaller(req);
    if (!caller) return json({ error: 'unauthorized' }, 401);
    if (!caller.isPro) return json({ error: 'pro_required' }, 402);
  }
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: 'invalid_input' }, 400);

  const { system, user } = healthCoachPrompt(
    parsed.data.payload,
    parsed.data.coachStyle,
    parsed.data.coachName?.trim() || undefined,
  );
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const out = healthCoachResultSchema.safeParse(await completeJson({ system, user, maxTokens: 900 }));
      if (out.success) return json(out.data);
    } catch (e) {
      console.error('analyze-health attempt failed', attempt, e);
    }
  }
  return json({ error: 'coach_unavailable' }, 502);
});
