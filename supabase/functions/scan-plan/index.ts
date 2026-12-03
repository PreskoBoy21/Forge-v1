// POST /functions/v1/scan-plan
// Body: { imageBase64: string (JPEG), note?: string }
// Reads a photo/screenshot of a training plan and returns it as days of
// exercises with sets and reps. Exercise names are matched to the Forge
// library when they clearly mean the same exercise; otherwise the name on
// the photo is kept (custom exercise). Nothing is stored here.
import { z } from 'zod';

import { completeJson } from '../_shared/ai.ts';
import { getCaller, json, preflight } from '../_shared/plan.ts';

const LIBRARY = [
  'Barbell bench press',
  'Dumbbell bench press',
  'Chest press machine',
  'Push-up',
  'Incline dumbbell press',
  'Incline chest press machine',
  'Cable fly',
  'Pec deck',
  'Overhead press',
  'Seated dumbbell press',
  'Shoulder press machine',
  'Lateral raise',
  'Cable lateral raise',
  'Lat pulldown',
  'Pull-up',
  'Assisted pull-up machine',
  'Seated cable row',
  'Chest-supported row machine',
  'One-arm dumbbell row',
  'Barbell row',
  'Face pull',
  'Back squat',
  'Leg press',
  'Hack squat machine',
  'Goblet squat',
  'Romanian deadlift',
  'Dumbbell Romanian deadlift',
  'Hip thrust',
  'Hip thrust machine',
  'Walking lunge',
  'Bulgarian split squat',
  'Leg extension',
  'Lying leg curl',
  'Seated leg curl',
  'Standing calf raise',
  'Dumbbell curl',
  'Cable curl',
  'Preacher curl machine',
  'Triceps pushdown',
  'Overhead cable extension',
  'Dips',
  'Cable crunch',
  'Plank',
  'Hanging knee raise',
];

const bodySchema = z.object({
  imageBase64: z.string().min(100).max(2_000_000),
  note: z.string().max(200).optional(),
});

const resultSchema = z.object({
  error: z.literal('not_a_plan').optional(),
  days: z
    .array(
      z.object({
        name: z.string().min(1).max(40),
        exercises: z
          .array(
            z.object({
              name: z.string().min(1).max(60),
              sets: z.number().int().min(1).max(10),
              repMin: z.number().int().min(1).max(50),
              repMax: z.number().int().min(1).max(100),
            }),
          )
          .max(20),
      }),
    )
    .max(7)
    .default([]),
});

const SYSTEM = `You read photos and screenshots of gym training plans (handwritten notes, apps, PDFs, spreadsheets) and turn them into structured JSON.
Rules:
- Return ONLY JSON: {"days":[{"name":"Push","exercises":[{"name":"Barbell bench press","sets":4,"repMin":6,"repMax":8}]}]}
- One object per training day, in the order shown. Use the day names from the photo (e.g. "Push", "Upper A", "Monday"); if there are none, use "Day 1", "Day 2"...
- If an exercise clearly is one of these library exercises, use the library name exactly: ${LIBRARY.join('; ')}.
- Otherwise keep the exercise name as written, in English, with normal capitalisation.
- "3x10" means sets 3, repMin 10, repMax 10. "3x8-12" means repMin 8, repMax 12. If reps are missing use 8-12; if sets are missing use 3.
- Ignore warm-ups, cardio and notes that are not exercises. At most 7 days and 20 exercises per day.
- If the image is not a training plan, return {"error":"not_a_plan","days":[]}.`;

Deno.serve(async (req) => {
  const pre = preflight(req);
  if (pre) return pre;
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  if (!Deno.env.get('AI_API_KEY')) return json({ error: 'ai_not_configured' }, 503);
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: 'invalid_input' }, 400);
  const caller = await getCaller(req);
  if (!caller) return json({ error: 'unauthorized' }, 401);

  const user = `Turn this training plan into JSON.${parsed.data.note ? ` Note from the user: ${parsed.data.note}` : ''}`;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const out = resultSchema.safeParse(
        await completeJson({
          system: SYSTEM,
          user,
          imageBase64: parsed.data.imageBase64,
          maxTokens: 2000,
        }),
      );
      if (!out.success) continue;
      if (out.data.error || !out.data.days.length) return json({ error: 'not_a_plan', days: [] });
      return json({
        days: out.data.days
          .filter((d) => d.exercises.length)
          .map((d) => ({
            ...d,
            exercises: d.exercises.map((e) => ({
              ...e,
              repMax: Math.max(e.repMin, e.repMax),
            })),
          })),
      });
    } catch (e) {
      console.error('scan-plan attempt failed', attempt, e);
    }
  }
  return json({ error: 'scan_unavailable' }, 502);
});
