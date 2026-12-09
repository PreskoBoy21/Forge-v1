# Forge content playbook (shared memory — update every run)

## Fixed IDs
- Metricool blogId `7513231`, timezone Europe/Berlin. TikTok @forge2680, Instagram @forge_gym.ai.
- ElevenLabs voice `RwGCfIzuc2tIJySQj0fD` (Ezra), model `eleven_v4`, generations_count 1.
- Media hosting: public branch `content-media` of github.com/PreskoBoy21/Forge-v1 → `https://raw.githubusercontent.com/PreskoBoy21/Forge-v1/content-media/<file>` (Metricool copies the file at scheduling time; delete files older than 3 days).
- Presko's rules: TikTok `isAigc: false`, IG `isAiGenerated: false`; captions have EXACTLY 3 hashtags, one always #gym.

## ⚠️ PRESKO 2026-11-24 (19:17): NEW PLAN — WAITLIST + QUALITY FIRST (overrides older slot/ratio rules)
- **Frequency:** 2 reels/day until 2026-12-07 (18:00 MAIN + 20:30 SECOND). From 2026-12-08: 1 reel/day at 18:00 (or 2 only if WEEK.md data says the second slot pays off). 12:30 slot retired.
- **Quality gate:** every reel needs ≥ 14/20 on the BRAND_BOOK scorecard AND a hook that lands in second 0–1. If the SECOND slot can't reach that, SKIP it (report why) — never post filler.
- **Audience mode is OVER for 1 in 5 posts.** Ratio 4 value : 1 Forge. The Forge post shows the app's "aha" (only real iOS screens from media/app/ — never mock screens, never features not in the build under review) and ends "Early access → link in bio". Until real app recordings exist in media/app/, the 1-in-5 is a value reel whose CTA line is "Want this done for you daily? Early access in bio." Never a link in the caption.
- **Bio link:** https://preskoboy21.github.io/Forge-v1/early/?src=tt (TikTok) / ?src=ig (Instagram). Waitlist rows have source early-tt / early-ig.
- **Format verdicts:** judge a format only after ≥ 6 posts AND ≥ 10 days on: 3-s hold, saves+shares per 1k views, profile visits → waitlist sign-ups. Never kill/keep on one post.
- **Metrics that matter (WEEK.md every Monday):** profile visits, bio link clicks, saves, shares, rewatches/avg watch, waitlist sign-ups per source (SELECT count(*), source from waitlist group by source — counts only, never read emails). First milestone: 100 sign-ups.
- **Founder offer (launch only, when Apple approves):** first 100 members lock in Pro at €19.99/year (normally €29.99) while subscribed. Only mention it in posts once the Stripe founder price + 100-use code exist (Presko confirms).
- **Real footage:** Presko is not filming yet. Use app screen recordings when they arrive, otherwise the animated templates (week.html, food.html, diff.html, solo.html). Free stock only as ≤2 s cuts inside a template, never a stock slideshow.
- Facebook = silent auto-copy, not counted in decisions.

## ⚠️ PRESKO 2026-11-24: 3 REELS A DAY, NO CAROUSELS + BRAND BOOK
12:30 answer reel (problem/question), 18:00 food comparison reel, 20:30 training reel. Carousels retired (they underperformed). BRAND_BOOK.md rules everything about voice, audience, scoring and growth.

## ⚠️ PRESKO 2026-11-23 (16:46): APPROVED FORMATS + PRIORITY = RELATABLE NUTRITION / FAT LOSS
Approved (all tested, refs in engine/v2/ref/): KNOW THE DIFFERENCE (diff.html), HOW TO in 5 steps (solo.html, steps.json), BEST LIFTS list (solo.html, list.json), HIDDEN MUSCLE (solo.html + "only", hidden.json), SAME CALORIES food side-by-side (food.html + food.js, food.json). Tier lists = never.
**Priority:** food/fat-loss topics people recognise themselves in → this is where virality + follows come from. **3 posts/day (Presko 2026-11-23):** 12:30 carousel (nutrition myth / fat-loss explainer), 18:00 food/fat-loss reel, 20:30 training reel. See RUN.md.
**Accuracy rule:** every calorie/protein number must be realistic (USDA FoodData Central-level values, portions stated in grams in the caption). No miracle claims, no "this food burns fat". Myths get debunked with the calorie-balance explanation.
**Topic bank (use in order, mark used in "Used v2 topics"):**
1. 500 kcal fast food vs 500 kcal cut plate (done as test)
2. Hidden calories in a "healthy" day: oil, sauces, latte, nuts, snack bites
3. Cutting carbs: why you lose weight fast (water + calories, not magic)
4. Same 300 kcal: chocolate bar vs Greek yogurt + berries + popcorn
5. Your latte is a meal: latte + syrup vs black coffee
6. Why the scale goes up after a cheat day (water/salt/glycogen, not fat)
7. Volume swaps for cutting: rice→cauliflower rice, chips→popcorn, soda→zero, candy→watermelon
8. 150 g protein without powder: eggs, Greek yogurt, chicken, salmon, cottage cheese
9. Fruit makes you fat? (banana vs donut, calories + fibre)
10. "Healthy" foods that ruin a cut: avocado toast, granola, nuts, smoothies, olive oil
11. Late-night eating myth: the clock vs total calories
12. Lean bulk vs dirty bulk plate
13. Weekend undoing the week: 5 days -500 vs 2 days +1200
14. Incline walk vs running for fat loss
15. Beginner thinks vs reality (supplements vs sleep/protein/progressive overload)
16. Liquid calories: soda, juice, beer vs water
17. Why you are always hungry on a cut (protein, fibre, volume)
18. 1 tbsp oil = 120 kcal: how much you actually pour
19. Pizza slice vs high-protein pizza wrap
20. How much fat loss per week is realistic

## ⚠️ PRESKO 2026-11-23: KNOW THE DIFFERENCE = lead format. Tier lists paused.
- He loved the side-by-side wrong vs right video (engine/v2/diff.html). Tier lists ("FORGE RANKS") underperform his taste → do NOT make them. Queued tier lists moved to days/queue/paused/.
- 10:00 reel = KNOW THE DIFFERENCE, only with exercises the v2 figure can draw (today: squat). If no new drawable exercise is available, skip the reel and post only the 18:00 carousel. Never repeat a topic.
- Research (RESEARCH.md): top proven angles = "how to X in 5 steps", "the perfect X", "X vs Y — which is better", "I tested N exercises".

## ⚠️ AUDIENCE MODE + FORMATS v2 (Presko, 2026-11-22) — overrides everything below
- Build an audience first. NO promotion: no app screens, no "Try Forge", no links, prices, Pro or trials.
- Formats (approved 2026-11-22): **Tier list** + **Form fix** reels (10:00, voiced) and **Carousels** (18:00). Templates in `engine/v2/`. Quiz reels, motion explainers and app demos are retired.
- Times: 12:30, 18:00 and 20:30 every day (2026 studies + US overlap).
- Figure v2 (detailed anatomical figure, `engine/v2/rig2.js` + `ex2.js`) is the only figure style. Library today: squat (good + bad). New exercises are added by Claude with Presko, not by the daily run.
- Why: IG avg views — quiz ~1.9k (Nov 3–14), motion explainers ~330, app promo ~130; TikTok carousels ~1.1k beat every TikTok video (~700).

- **Script framework (Presko, 2026-11-23):** every post is written with SCRIPT_FRAMEWORK.md (3-second hook, 5–10-word sentences, visual change every 2–3 s, loop ending or micro-CTA, 5-part output incl. 3 hook options and a score). Hashtags now 5–7 incl. #gym. App integration stays N/A while AUDIENCE MODE is on.
- Queued scripts live in `days/queue/DATE.md` and are used first.

## Used v2 topics (never repeat)
- 2026-12-09 18:00 fat loss traps #09: Christmas dinner plate — 100 g turkey + 250 g roast potatoes + 150 g stuffing + 2 sausages 100 g + buttered sprouts + gravy (1,242 / 64 g P) vs 200 g turkey + 120 g potatoes + 60 g stuffing + 1 sausage + 150 g sprouts + gravy (826 / 80 g P) (delivers 12-08 tease; teases 12-10 office party plate)
- 2026-12-09 20:30 protein check #04: eating clean and still hungry — 'clean' day oats/hummus-avocado toast/almonds/pasta (1,583 / 47 g P) vs eggs/chicken-rice/Greek yogurt/salmon-potatoes day (1,596 / 143 g P) — 1-in-5 CTA reel
- 2026-12-08 18:00 fat loss traps #07: Christmas cookies — 12 butter cookies 120 g (560) vs salmon 150 g + boiled potatoes 250 g + green beans 100 g (559); 7 vs 39 g protein (delivers 12-07 tease)
- 2026-12-08 20:30 fat loss traps #08: Taco Tuesday — 3 tacos with 80/20 beef + 40 g cheddar + 40 g sour cream (749) vs 95/5 beef + 20 g cheddar + salsa + 0% Greek yogurt (537); teases 12-09 Christmas dinner plate
- 2026-12-07 18:00 protein check #03: cheese + nuts vs 0% Greek yogurt + tuna for 50 g protein (cheddar 100 g 403 + almonds 118 g 683 = 1,086 vs yogurt 250 g 148 + tuna 100 g 116 = 264) — 1-in-5 CTA reel
- 2026-12-07 20:30 same calories #06: pasta night (150 g dry pasta + 125 g marinara + 20 g parmesan = 699 / 29 g P vs 80 g pasta + same + 150 g chicken = 687 / 66 g P); teases 12-08 Christmas cookies
- 2026-12-06 18:00 same calories #05: meal prep rice vs potatoes (chicken 150 g 248 + broccoli 100 g 35 + rice 200 g 260 = 543 vs + boiled potato 300 g 258 = 541; Holt 1995 satiety index)
- 2026-12-06 20:30 volume swaps #01: chips 50 g 268 vs air-popped popcorn 70 g 271 (≈ 9 cups, 10 g fibre) — bank #7 volume swaps (chips→popcorn)
- 2026-12-05 18:00 fat loss traps #06: burger night — cheeseburger + medium fries 117 g + 500 ml cola (1,003) vs same burger + small fries 71 g + zero cola (650), saved 353
- 2026-12-05 20:30 hidden calories #05: smoothie (banana, 300 ml whole milk, 32 g PB, 50 g oats, 21 g honey = 735) vs 3 glazed donuts 60 g (726); fix skim milk + 150 g 0% Greek yogurt + 30 g oats = 413 — bank #10 smoothies
- 2026-12-04 18:00 fat loss traps #05: 4 beers (4×500 ml = 860) vs 3 cheese pizza slices (855), fix every 2nd drink water/zero = −430
- 2026-12-04 20:30 protein check #02: 150 g protein without powder (3 eggs 19 + 250 g 0% Greek yogurt 26 + 200 g chicken 62 + 100 g cottage cheese 10 + 150 g salmon 33, ~1,080 kcal) — bank #8; 1-in-5 CTA reel
- 2026-12-03 18:00 hidden calories #04: Caesar salad (773) vs cheeseburger (428), fix 1 tbsp dressing + no croutons = 389
- 2026-12-03 20:30 protein check #01: peanut butter 114 g = 670 kcal vs chicken breast 80 g = 132 kcal for 25 g protein
- 2026-12-02 18:00 hidden calories #03: same Greek-yogurt bowl, granola + almonds vs 0% yogurt + half granola + blueberries (603 vs 316) — bank #10 'healthy' foods; 1-in-5 CTA reel
- 2026-12-02 20:30 fat loss traps #04: uncounted bites (cheese, nuts, chocolate, fries = 531) = a full chicken/rice/salad dinner
- 2026-12-01 18:00 same calories #04: 2 cheese pizza slices vs pizza wrap (24 g vs 66 g protein at ~560 kcal) — bank #19
- 2026-12-01 20:30 fat loss traps #03: eating late vs couch snack (dinner 10 pm 468 vs dinner 7 pm + chocolate 789) — bank #11
- 2026-11-30 18:00 fat loss traps #02: drinks erase the deficit (latte 190 + 500 ml cola 210 daily → −3,500 becomes −700) — bank #16 liquid calories
- 2026-11-30 20:30 hidden calories #02: same chicken, 3 tbsp vs 1 tsp olive oil (606 vs 288 kcal) — bank #18 oil pour
- 2026-11-29 18:00 same calories #03: croissant + OJ vs eggs/yogurt/berries/toast breakfast (protein 7 g vs 38 g at ~400 kcal) — 1-in-5 early-access CTA reel
- 2026-11-29 20:30 know the difference #04: squat vs RDL for hamstrings (Kubo 2019)
- 2026-11-27 18:00 fat loss traps #01: weekend erases the week — pre-scheduled
- 2026-11-26 18:00 myth: fruit vs donut (3 bananas ≈ 1 donut) — pre-scheduled
- 2026-11-25 18:00 same calories: 500 kcal fast food vs cut plate — pre-scheduled
- 2026-11-25 20:30 hidden muscle: glutes / lower back — pre-scheduled
- 2026-11-28 18:00 same calories: 4 pm snack, chocolate bar vs yogurt+berries+popcorn — pre-scheduled
- 2026-11-26 20:30 know the difference: barbell row wrong vs right — pre-scheduled
- 2026-11-27 20:30 how to squat in 5 steps — pre-scheduled
- 2026-11-28 20:30 best lifts: 4 barbell lifts — pre-scheduled
- 2026-11-22 18:00 tier list: chest exercises
- 2026-11-23 10:00 form fix: squat (heels up / knees forward)
- 2026-11-23 18:00 carousel: steal my chest day
- 2026-11-24 12:30 carousel: always hungry on a cut (bank #17)
- 2026-11-24 18:00 food reel: hidden calories in a healthy day (bank #2) — HIDDEN CALORIES #01
- 2026-11-24 20:30 know the difference #02: RDL vs deadlift
- paused (not used): 2026-11-24 back tier list · 2026-11-25 shoulder tier list · 2026-11-26 supplements tier list

## BRAND IDENTITY (approved by Presko 2026-11-20 — every post follows this)
- **Who we are:** Forge — the AI gym coach that adapts to your real life: your sleep, your food, your schedule.
- **One line:** *Know what to do today.*
- **Mission:** give every regular gym-goer the guidance of a personal trainer — without paying €100+/month for one.
- **Audience:** 18–30, trains 3–5×/week, past beginner, wants muscle or fat loss, tracks in a notes app or not at all, can't afford a PT. Mainly guys (EU + US), women second.
- **Enemy:** guessing — notes apps, copy-paste programs, gym-bro myths.
- **Why Forge:** reads your sleep and changes today's workout, exact weight for every set, food from a photo, and tells you *why*.
- **Personality:** a straight-talking coach friend — direct, science-backed, a bit funny. Never aggressive "no excuses", never wellness-fluffy, never medical claims.
- **Voice:** short sentences, real numbers, "you", no hype words (game-changer, revolutionary, insane), honest.
- **Face:** Presko, ICT student in the Netherlands who built the coach he wanted (founder clips when he sends them).
- **Price story:** a year of Pro costs less than one PT session. Plans: Free, or Pro €4.99/mo · €29.99/yr. **No free trial** (Presko's choice) — never promise one.
- **Pillars (weekly mix):** (1) **Gym truths** ~50% — science-backed hooks/debates ("true or false?", "comment 1 or 2") → reach. (2) **Coach calls** ~35% — a real situation → what the app decides (real app screens) → clicks. (3) **Building Forge** ~15% — behind the scenes, founder, later real user wins (never invented) → trust.
- **Funnel targets (to 100 paying):** ~2,500 sign-ups ≈ 12–15k app visitors. Weekly targets live in WEEK.md.
- **CTA:** "link in bio" (TikTok `?ref=tiktok`, IG `?ref=ig`, FB `?ref=fb`). When PLAYBOOK says `DM_KEYWORD: COACH` is live, switch captions to "Comment COACH and I'll send you the link".
- DM_KEYWORD: off

## BRAND LOOK (since 2026-11-20, Presko): ONE look everywhere — app, icon, website, videos, stories
- Black #000000 + orange #FF6A1A + white text, grey #8E8E8E for details. NO lime, NO aqua/blue, NO other accent (red only for "bad").
- Anton headlines, Inter Tight text, JetBrains Mono small labels.
- Only 2 video formats, same look: (1) short voiced reels (story/POV/debate hook, real app footage, captions synced to the voice, soft end card "FORGE · link in bio"), (2) app demo / problem→Forge explainer in motion v3. No other styles.

## GOAL since 2026-11-19: traffic to the WEB APP
- Presko: "make them all about the web app so it can actually bring traffic there… i want to see if people will use it."
- Web app `https://preskoboy21.github.io/Forge-v1/app` (free in browser, no download; Pro €4.99/mo or €29.99/yr via Stripe). Bio links: TikTok `…/app/?ref=tiktok`, IG `…/app/?ref=ig`.
- Success = web visitors by ref + sign-ups (Supabase `app_events` name='app_open', platform='web', props.ref), not just views.
- 12:00 = "Problem → Forge" (gym topic + real numbers → app screen that solves it). 17:00 = "App demo" (POV/feature demo in phone mockups). Story 11:00 = app promise + "Try Forge free — link in bio".
- Every caption ends "Try Forge free 👉 link in bio (no download)" + 3 hashtags incl. #gym. TikTok `commercialContentOwnBrand:true`.
- App screens: `engine/assets/app/*.jpg` (welcome, checkin, today_ready, train, snap, body, paywall). Reference build: `days/2026-11-19/app-demo/cfg.json` (Presko's first app demo, 25 s).
- Never fake results, testimonials or features; example numbers labelled EXAMPLE.

Used demo angles: Price: PT €60–90/h (Trustlocal 2026, DE) vs Forge Pro €29.99/yr → today plan, exact weights, protein left, paywall, 'trainer or app?' (2026-11-22); Coach call: when to add weight — 3 checks (sleep 8h/protein 104%/weight 83.1) → readiness 100 → 'add weight on your first lift' → leg press 145 kg EXAMPLE, debate 'feel or plan?' (2026-11-21); POV: I let an AI coach plan my gym day (check-in → readiness 93 → exact weights → snap protein → weekly verdict) (2026-11-19 reference); Stop logging sets in your notes app (notes card vs train exact weights → tap exercise how-to → body 14-day sleep → snap photo/barcode) (2026-11-20)

## What works (data, newest first)
- 2026-12-09 (Wed, built + scheduled both slots): followers IG 20 (±0), TikTok 41 (±0), TT profile views 0; waitlist 0 rows (15 days), web 1 untagged visitor in 24 h. **Pasta night (follow-tease) climbed 503 → 1,475 IG at ~37 h (41.8% skip, 11.7 s watch, 4 saves)** = 6th 20:30 food reel past ~1.3k on day 2. Day-1 at ~13 h: Christmas cookies 235 IG (43.2% skip = good hold, slow reach), Taco Tuesday 155 (52.8% skip); TT 628 / 642. **Cheese + nuts CTA reel stuck at 153 at ~37 h (65% skip)** → 2 of the last 3 'X for protein?' / 'Same X' CTA openers died on IG; today's CTA reel opens on Alex's own pain ('Eating clean and still hungry?') instead. Follow-tease week: North Star still ±0 after 2 teases (12-07, 12-08) — judge Mon 12-14. Today: Christmas dinner plate (delivers tease, teases office party plate) + eating clean but hungry (CTA).
- 2026-12-08 (Tue, built + scheduled both slots): followers IG 20 (±0), TikTok 41 (±0), TT profile views 0; waitlist 0 rows (14 days), web 0 visitors in 24 h. **Cheese + nuts CTA reel = 128 IG at ~13 h (63.6% skip)** — 3rd CTA reel to start slow on day 1 (croissant 216 → 1,252, 150 g protein 255 → 1,636, yogurt bowl 135 stayed dead) → judge at 48 h before blaming the CTA; the protein-check 'X for protein?' opener may be weaker than a meal-moment question. **Pasta night (follow-tease ending) = 503 IG at ~13 h (43.2% skip = good hold)**, TT 611 with 13 likes + 2 comments (best TT engagement of the week). Chips vs popcorn climbed 437 → 782 IG (day-2 pickup again). TikTok flat 609–721. Today: Christmas cookies (delivers the tease) + Taco Tuesday (weekday trigger, teases Christmas dinner).
- 2026-12-07 (Mon, built + scheduled both slots, WEEK.md written): followers IG 20 (±0), TikTok 41 (+1 on 12-06) → week North Star +4 (IG +2, TT +2). Waitlist still 0 rows (13 days). **Rice vs potatoes = 1,699 IG at ~13 h (47.5% skip, 10.2 s) = fastest day-1 IG open we've ever had**, but only 2 saves; chips vs popcorn 437 at 13 h (43.5% skip = good hold, slow start → check at 48 h). TikTok 702 / 632. Week: IG avg 1,116/reel (+67%), TT 633 (flat), saves+shares 2.0/1k. Format verdicts in WEEK.md: food reels KEEP, training reels KILL as a slot, 'Same X. N apart' KILL. Dec 8 call: keep 2 reels/day (20:30 food median 1,305 ≈ 18:00 1,401). Week test = follow-tease ending (today's 20:30 promises Christmas cookies for 12-08 18:00, queued). Today: cheese + nuts vs yogurt + tuna (CTA) + pasta night.
- 2026-12-06 (Sun, built + scheduled both slots): followers IG 20 (+1 on 12-05), TikTok 40 (±0), TT profile views 0; waitlist 0 rows (12 days); web 7 d: 2 visitors ref=ig (old /app/?ref=ig link?) + 5 untagged. **150 g protein CTA reel climbed 255 → 1,626 IG at ~37 h with 11 saves (6.8 saves+shares/1k = best of the week)** → the CTA line doesn't hurt; a full-day list is the most saveable thing we post. Burger night 1,423 IG at ~13 h (45.5% skip) = 2nd-fastest day-1 open after beers; smoothie 851 (45.3%). TikTok flat 605–647 again. Saves are the weak metric: 2.3 saves+shares per 1k IG views this week (target ≥ 6). Today: rice vs potatoes for meal prep (Sunday) + chips vs popcorn (movie night).
- 2026-12-05 (Sat, built + scheduled both slots): followers IG 19 (+1 on 12-04), TikTok 40 (±0), TT profile views 0; waitlist 0 rows (11 days). **4 beers vs 3 pizza slices = 1,285 IG at ~13 h (41.5% skip, 10.7 s) = fastest day-1 IG open of any food reel** (TT 635, 5 comments = most TT comments this week) → a Friday-night named-food question with two indulgent foods is our best opener. **150 g protein CTA reel = 255 IG at 13 h (49.2% skip)** (TT 631, 17 likes) — 2nd CTA reel in a row slow on day 1; check at 48 h before blaming the CTA line. Day-2 pickups again: peanut butter 506 → 1,295, Caesar 350 → 623. 20:30 food reels at ≥37 h now 277 / 1,045 / 1,308 / 1,295 (median ~1,170) vs 20:30 training ~180 → week test KEEP. TikTok flat 600–650. Today: burger night (keep the burger, swap the sides) + smoothie vs 3 donuts.
- 2026-12-04 (Fri, built + scheduled both slots): followers IG 18 (±0), TikTok 40 (+1 on 12-03), TT profile views 0; waitlist 0 rows (10 days). **Uncounted bites (20:30) climbed 288 → 1,281 IG at ~37 h with 4 shares** = 3rd 20:30 food reel past 1k on day 2 (drinks-style sums travel). Day-1 at ~13 h: peanut butter (20:30) 506 IG (53% skip) / TT 621, Caesar salad (18:00) 350 IG (59.8% skip) / TT 641. Yogurt-bowl CTA reel stuck at 135 (69.6% skip) → the 'Same X. N kcal apart' opener, not the CTA line, is the problem (croissant CTA reel hit 1,254). **Week test (food at 20:30) = KEEP on IG:** 20:30 food reels at ≥37 h: oil 277, eating late 1,045, bites 1,281 (median 1,045) vs last week's 20:30 training median ~180 → clears the ≥360 bar; final 1-vs-2 reels/day call for Dec 8 goes in Monday's WEEK.md. TikTok flat ~600–650. Today: 4 beers vs 3 pizza slices (Friday trap) + 150 g protein without powder (CTA).
- 2026-12-03 (Thu, built + scheduled both slots): followers IG 18 (±0), TikTok 39 (±0), TT profile views 0; waitlist 0 rows (9 days). **Eating late (20:30) climbed 141 → 1,016 IG at ~37 h** (48.4% skip, 10.4 s) = day-2 pickup again; pizza vs wrap 1,308 IG (5 saves, 2 shares). **Yogurt bowl CTA reel = 133 IG at ~15 h, 69.1% skip = worst food-reel open yet**; bites 288 IG (47.8% skip). → 'Same X. N kcal apart' openers stall on IG (oil 277, bowl 133) while named-food QUESTION hooks hit 1k+ (fruit vs donut, pizza or this?, eating late?, drinks erase it). Rule: open with a named-food question, never 'Same X. N apart'. Week test (food at 20:30): 1,016 + 277 at ≥37 h vs training median ~180 → 20:30 food beats 20:30 training, but only with a question hook; verdict Dec 4–5 at 48 h. TikTok flat ~600–610 for every reel. Today: Caesar salad vs burger (18:00) + peanut butter protein myth (20:30).
- 2026-12-02 (Wed, built + scheduled both slots): followers IG 18 (±0), TikTok 39 (±0), TT profile views 0; waitlist 0 rows (8 days). **Pizza vs wrap = 1,258 IG at ~13 h with 5 saves + 2 shares (42.4% skip, 9.5 s)** — fastest IG open of any food reel so far; named comfort food + 'same kcal' works. **Eating late (20:30) = 141 IG at 13 h (56.8% skip)**, TT 595. Oil pour (20:30) settled at only 277 IG at ~37 h vs drinks trap 1,399 → week test (food at 20:30) is trending to FAIL on IG: 20:30 is weak whatever the topic; TikTok flat ~600 at both slots. Final verdict Thu/Fri at 48 h → Dec 8 likely 1 reel/day at 18:00. Today: yogurt bowl (CTA) 18:00 + uncounted bites 20:30.
- 2026-12-01 (Tue, built + scheduled both slots): followers IG 18 (±0), TikTok 39 (±0), TT profile views 0; waitlist 0 rows. **Drinks trap (week.html, FLT #02) = 951 IG at ~13 h (49.5% skip, 9.4 s)** — fastest IG start of any food reel except fruit vs donut; TT 651. **Oil pour at 20:30 = 189 IG at ~13 h (50.6% skip)** (TT 605) — week test needs its 48 h number before judging. Croissant CTA reel climbed 216 → 1,252 IG at ~40 h (3 saves, 1 share, 0 comments) = day-2 pickup again; CTA line did not hurt reach. 20:30 still lags 18:00 on IG at 13 h for every format so far → judge week test at 48 h on Wed/Thu. Today: pizza vs wrap (18:00) + eating-late myth (20:30, 2nd food reel).
- 2026-11-30 (Mon, built + scheduled both slots): followers IG 18 (+2 on 11-29), TikTok 39 (±0); waitlist 0 rows. **Croissant vs eggs (1-in-5 CTA reel) = best TikTok start in a week: 805 views, 22 likes, 2 comments at ~13 h** (TT avg ~600) but IG only 216 at 13 h (54.6% skip, 7.8 s) — IG judges at 48 h. Squat vs RDL 207 IG / 624 TT at 13 h (39.9% skip = good hold, low reach). **4 pm snack climbed 722 → 1,400 IG (day-2 pickup again; 6 likes, 0 saves).** Food reels at 18:00 now avg 1,188 IG (n=5 at ≥48 h) vs 20:30 training median ~180 → this week's test = food reel at 20:30 too. Engine: week.html now takes overlay bars (days entries with i + from), CFG.fix, CFG.goneZero/goneSub, CFG.css.
- 2026-11-29 (built + scheduled both slots): followers IG 16 (±0), TikTok 39 (+1); waitlist 0 rows. **Weekend trap (week.html) climbed 169 → 1,485 IG at ~40 h with 5 saves + 16 shares (37.9% skip, 10.7 s) = best share count of the v2 era** → a sum the viewer can apply to their own weekend gets shared; keep a Fat Loss Traps #02 in the bank. **20:30 training reels on IG are stuck at ~150–170 (5 of 6: glutes 166, row 151, squat how-to 157, lifts 164, squat fix 169); only RDL vs deadlift (1,278) broke out** → 20:30 = only 'X vs Y, not the same' contrast reels, otherwise a second food reel. Food reels at 18:00 IG: 1,294 / 485 / 1,266 / 1,485 / 722 (n=5, 7 days — still no verdict). TikTok flat 520–660 for every format. Today = first breakfast-protein comparison (food.html now supports unit 'PROTEIN', css/panel overrides; new food icons croissant + juice) and squat vs RDL.
- 2026-11-28 (analytics-only, both 11-28 slots pre-filled): followers IG 16 (±0), TikTok 38 (±0), TT profile views 0; waitlist 0 rows; web 0 visitors in 24 h. **Weekend-erases-the-week (week.html, Fat Loss Traps #01) = best TikTok engagement yet:** 26 likes + 3 shares on 520 views at ~15 h (≈ 5.8 shares+ per 1k vs ~1–2 before), but IG only 169 (46.8% skip, 8.5 s). → a relatable 'your weekend' trap with a simple money-style sum travels on TikTok; IG needs it at 48 h before judging. **How to squat in 5 steps = weakest IG open of the v2 era:** 152 IG, 68.1% skip, 4.4 s watch (TT 569) → a plain 'How to X in 5 steps' title gives IG no reason to stop; training reels need a mistake/contrast hook in second 0–1. Fruit vs donut settled at 1,266 IG but still 0 saves/shares. Queue is empty (only days/queue/paused) and no real app recordings in media/app/ → 11-29 run must make both reels from scratch; 11-29 18:00 = the 1-in-5 'Want this done for you daily? Early access in bio.' value reel.
- 2026-11-27 (analytics-only, slots pre-filled to 11-28): followers IG 16 (±0), TikTok 38 (±0), TT profile views 0; waitlist 0 rows; web 0 visitors in 24 h. **Fruit vs donut = fastest food start yet:** 1,207 IG at ~15 h (47.5% skip, 7.4 s) vs hidden calories 185 at the same age → a myth-question hook with 2 named foods ('Fruit makes you fat?') opens better on IG than a text-heavy claim. BUT 0 saves / 0 shares / 0 comments on 1.2k views → reach without action; next food reels need a stronger save reason (a swap list or number worth keeping) on screen. 500 kcal plates kept climbing 155 → 464 IG (day-2 pickup again). Barbell row KTD 148 IG at ~13 h (45% skip) / TT 592. TikTok steady 590–660. Food reels on IG now 1,294 / 464 / 1,207 (n=3) — still no verdict (need ≥6 / ≥10 days). 11-29 18:00 + 20:30 are the first empty slots → tomorrow's run fills them; 11-29 18:00 should carry the 1-in-5 'Want this done for you daily? Early access in bio.' CTA.
- 2026-11-26 (analytics-only, slots pre-filled to 11-28): followers IG 16 (±0), TikTok 38 (±0); waitlist 0 rows. **Day-2 pickup on IG:** 11-24 hidden-calories food reel 185 → 1,289 IG (44% skip, 9.5 s, 3 saves + 2 shares) and RDL vs deadlift 775 → 1,271 (35% skip, 9.0 s, 4 saves + 3 shares) ≈ 4–6 saves+shares per 1k views vs ~0–1 on the old app-promo reels → judge IG at 48 h, not 24 h. 11-25 at ~13 h: 500 kcal plates IG 155 (54% skip) / TT 653; glutes hidden muscle IG 139 (57% skip) / TT 607. TikTok steady 600–700 per video whatever the format. No format verdict yet (food reels n=2, need ≥6 posts / ≥10 days). Gap still open: no 1-in-5 'Early access in bio' CTA reel queued — 11-29 18:00 is the first empty slot.
- 2026-11-25 (analytics-only run, all slots pre-filled to 11-28): followers IG 16 (±0), TikTok 38 (±0). Waitlist = 0 rows (no sign-ups yet; bio link early/?src= may not be live in bios — check). 11-24: RDL vs deadlift (KNOW THE DIFFERENCE) 775 IG / 35% skip / 9.1 s watch = 2nd-best IG reel this week, TT 341 at ~13 h; hidden-calories food reel only 185 IG / 56% skip / 7.2 s but TT 470 + 14 likes (best TT like count this week); hunger carousel TT 660. → IG: side-by-side "X vs Y, not the same" opener holds; the food reel's text-heavy first second lost IG. Not a format verdict yet (1 food reel, need ≥6 posts / ≥10 days). No 1-in-5 "Early access in bio" CTA reel is in the queue through 11-28 — next free slot (11-29) should carry it.
- 2026-11-24 AUDIENCE: followers IG 16 (±0), TikTok 38 (±0), FB 1 (+1) on 11-23. Chest tier list (11-22 17:11) = 1,566 IG / 39.7% skip / 12.9 s watch — best IG reel since the quiz era; TT 672. Squat form fix (11-23) = only 164 IG (54.5% skip, 6.1 s) / 636 TT; chest-day carousel TT 616. → Ranking/list content still travels on IG; the slow wrong-vs-right squat opener didn't. Web (info only): 1 visitor, 0 sign-ups. Today = first food reel + first nutrition carousel → judge by follows + comments tomorrow.
- 2026-11-22 FUNNEL: web 24 h = 6 visitors (fb 3 — first day of Facebook, all from the clickable ?ref=fb caption link; ig 1; untagged 2) → 2 sign-ups → 1 paywall view → 0 checkout clicks → Pro count now 1 (account created 11-21 12:27 already Pro, no checkout screen logged — ask Presko if it's his test). 7 days: ~50 visitors → 20 reached sign-in → 4 sign-ups → 3 paywall → 0 checkout. #1 weakness = sign-in → sign-up (80% drop). Week test day 1 (short debate + app): IG 127 / 113 (62–66% skip, 4–6 s watch), TT 670 / 600 → the debate ending alone does NOT rescue app reels on IG; the first 3 s are the problem. FB clickable link = best visitors per post so far.
- 2026-11-21 FUNNEL: web 24 h = 12 visitors (3 tagged ?ref=ig — first tagged traffic, 9 untagged) → 10 reached sign-in → 0 sign-ups → 3 saw the paywall → 0 checkout → 0 Pro (6 users total). #1 weakness = sign-in → sign-up (100% drop). First app reels were our lowest IG ever: sleep→check-in 148 (47% skip), notes-app demo 115 (64% skip, 3.8 s watch); TikTok 656 / 643. Debate 'comment 1 or 2' reels still hold 1.1–2.1k IG → today = week test day 1: two ~20 s debate reels (skinny fat cut-or-bulk; coach call 'add weight by feel or plan') on TT + IG + FB (Facebook now connected; FB posts carry a clickable ?ref=fb link).
- 2026-11-19 IG motion day 5: alcohol 209 (61.7% skip) + body fat & T 158 (57%) at ~20 h — result-first frame 0 didn't lift IG. 9 motion reels avg ~380 IG vs quiz 1.1–2.1k; only sleep & T (1.38k) and protein (647) broke 500 (everyday, personal stakes). TikTok flat ~700 (body fat & T 712 / 12 likes best). Today: highest-stakes topic (steroids & heart, risk-only, 71% number at frame 0) at 12:00 + famous debate claim (carbs) at 17:00. Flagged Presko again: motion costs ~75% of IG reach vs quiz — his call.
- 2026-11-18 IG drop day 4, worst yet: 11-17 sets volume 152 IG (68% skip) + T-boosters 123 (70% skip) at ~20 h, vs quiz reels 26–40% skip. Protein climbed to 639, sleep & T stays best motion reel (1.38k). TikTok unchanged (695 / 680). Presko's own manual Notion-tracker TikTok (11-17 14:31, not ours) hit 12.2k / 788 likes. Flagged Presko again. Today: result-first frame 0 (the payoff number −24% huge on screen) + personal-stakes topics (alcohol, body fat & T).
- 2026-11-17 IG drop day 3: 11-16 motion reels 303 (reps vs weight, 59% skip) + 428 (protein, 53%) at ~20 h, even with a training topic at 12:00 and the hook fully static at frame 0. BUT sleep & T (11-15) climbed late to 1,377 IG / 45% skip — personal-stakes (testosterone/body) topics can work in motion style. TikTok unchanged (694 / 729). Flagged Presko (debate hook or one quiz-style reel back?). Today: debate-style claim + stat hook (sets volume) and a T topic (T-boosters) → measure.
- 2026-11-17 Unknown IG reel at 13:07 on 11-16 ('#gym #gymtok #creatine', 127 views, 80% skip) is not in posted.md — likely posted manually; ignore in baselines.
- 2026-11-16 ALERT — first motion v3 day on IG collapsed: creatine 178 views (56.8% skip, 6.2 s avg watch), sleep & T 395 (52.5% skip, 7.1 s) vs quiz/worth reels 1.5–2.1k (26–40% skip, 10–14 s). TikTok unchanged (724 / 755). → It's the first 3 s on IG, not the slot. Test today: whole claim readable at frame 0 (no words animating in), training topic at 12:00 (progressive overload), one huge number/symbol at frame 0. If IG stays < 500 again tomorrow, flag Presko: consider a debate/'is it…?' hook or mixing one quiz-style reel back in.
- 2026-11-15 17:00 is NOT dead: straps & belts 'cheating' reel = 2.1k IG (beat 12:00's 1.8k) + 910 TT (best TikTok reel since 11-08), lowest IG skip (25.9%), 13.7 s avg watch. The 2-day 17:00 slump was topic (shoulder swap, back myths), not slot → keep 17:00; debate/'is it cheating' claims work on both apps.
- 2026-11-15 First style-v3 motion explainers shipped: creatine water myth (12:00, 26.5 s) + sleep & testosterone (17:00, 25.4 s) → measure tomorrow vs quiz baseline (IG ~1.5–2.1k, TT ~700). Note: grain makes the mp4 ~50 MB — fine for GitHub raw/Metricool so far.
- 2026-11-14 17:00 IG reel collapsed 2 days running (shoulder swap 192, back myths 302) while 12:00 held ~1.5k (curl mistakes 1.6k, chest versus 1.5k). Back myths had a normal 38% skip → it's reach, not the hook. Put the strongest reel at 12:00; if 17:00 stays <500 on IG for a 3rd day, ask Presko about moving Reel 2's slot.
- 2026-11-14 Shipped chest mistakes (incline too steep + butt off bench) at 12:00 and the first WORTH reel (straps + belt, 'cheating?' opener) at 17:00 → measure tomorrow.
- 2026-11-13 SWAP + question opener flopped: 'Shoulders not getting any wider?' = 162 IG views / 58% skip, 526 TT (worst in 14 d). Chest versus held 1.5k IG. → pause swap; open on a bold body-part claim, not a question. Myth + mistake still hold IG ~2.1k.
- 2026-11-13 Shipped curl mistakes (arms, 12:00) + back myths (17:00) with statement hooks ('These 2 curl mistakes…', 'Back day myths you still believe') → measure whether statement openers beat question openers on TT frame 0.
- 2026-11-12 Upper body back on track on IG: chest myths + pulldown mistakes both ~1.7k in ~20 h (calves versus stuck at 915) → keep IG on chest/back/arms/shoulders. TikTok reels flat at 660–730 for 8 in a row regardless of format; only the 2 TT carousels (1.1k) and incline versus (1.3k) broke 1k → TikTok needs a different first frame or more carousels, not a new reel format.
- 2026-11-11 Legs are bottom on IG for the 3rd time (calves versus 422 views, 50% skip rate) → no leg reels on IG until a strong upper-body streak; if legs, TikTok-only test.
- 2026-11-11 TikTok is flat at ~710–730 for 6 posts in a row (myth, mistake, versus all the same) → the first frame, not the format, is the limit; test bolder frame-0 claims. Ab myths dropped to 1.2k IG (myth quizzes were 2.0k+) → chest/back/arms myths only.
- 2026-11-10 TikTok sits at 700–800 for every format; only versus reels with a named muscle + study broke 1k (incline 1.3k, press vs raise 1.2k). Shipped first ab myth quiz + calves versus today — measure tomorrow.
- 2026-11-09 Versus with a named muscle + a real study is our best non-myth format on BOTH apps (incline vs flat 2.8k IG / 1.3k TT, most comments). Keep 1 versus reel in rotation; myth quizzes hold IG at 2.0–2.3k but generic '2 gym myths' TikToks stall at 300–800.
- 2026-11 IG is the stronger channel (quizzes 2.6k–3.7k views, 99% non-followers). TikTok 250–1,700.
- Best format on both: "2 gym myths: true or false?" — 2 myths, 3-2-1 guess gap, FALSE stamp, one-line why, CTA "which one did you believe? comment 1 or 2".
- Personal hooks win: "myths you probably did today", "your gym bro still swears by", "that keep your arms small". Say "2 gym myths" (or "2 arm myths") in the first second; never give the answer in the hook.
- Name the body part (arms/chest/back/glutes) → 3–5× engagement in niche data.
- Retention: payoff by second 3, something changes every 1–1.5 s, 22–26 s total.
- "Scale went up → it's not fat" format is BURNT OUT. Diet-only topics do badly. Gym training topics first.
- Engagement CTAs that work: side-picking ("comment 1 or 2", "flat or incline?"). "Answer in one word" / "comment day one" got 0 comments.

## Formats (engine/build.py `format`)
myth · mistake · versus · swap · worth — max one myth reel per day; rotate the rest. Myth quiz = proven baseline; track the other formats in "What works" and shift the mix toward what wins.

## Hook rules
1. Never give the answer in the hook — promise it. 2. Open with tension the viewer feels, not a tip list.
3. Specific > vague (body part, lift, number). 4. No "stop scrolling / you need to see this". 5. No "Did you know…?" + known fact.
6. Two posts in one week never share the same hook template opening words.

## Used topics (never repeat) — myths so far:
more gym days = more muscle; rest day = couch; sweating = fat burn; no soreness = no growth; 30-min protein window; women get bulky; 30 g protein per meal limit; cardio kills gains; fasted cardio; fat-burning zone; fat-burning foods; creatine myths; light weights can't build muscle; need a new workout every week; squats are bad for your knees; muscle turns into fat; every set must go to failure; machines don't build real muscle; shorter rest builds more muscle; mind-muscle connection is bro science; stretching before lifting prevents injuries; slow reps build more muscle; next-day soreness is lactic acid; lifting makes you stiff; lifting stunts your growth; the squeeze at the top builds the most muscle; push-ups can't build a big chest; never let knees go past toes; can't build muscle after 40; you need protein shakes to grow; curls are all you need for big arms; hammer curls are just forearms; overhead press ruins your shoulders; deadlifts are bad for your back; beginners need a body-part split; you need 2-hour workouts; bench: bouncing the bar off the chest (mistake); bench: flaring elbows to 90° (mistake); hip thrust vs squat for glutes (tie, Plotkin 2023); hip thrust vs squat for quads/adductors (squat wins); crunches burn belly fat (myth, Vispute 2011); abs only need high reps, no weight (myth); standing vs seated calf raise (standing wins, Kinoshita 2023); full vs stretched bottom-half calf reps (stretch wins, Kassiano 2023); lat pulldown behind the neck (mistake); lat pulldown leaning/swinging way back (mistake); squeeze presses build inner chest (myth); dips are only a triceps exercise (myth, McKenzie 2022); chest once vs twice a week (twice wins, Schoenfeld 2016); 1 vs 3 sets per exercise (multiple sets win ~40%, Krieger 2010); heavy swinging lateral raises (swap → strict); only pressing for shoulders (swap → add rear delt flyes); curls: swinging the weight up (mistake); curls: never lowering all the way down (mistake, Pedrosa 2023 initial vs final ROM); pull-ups only work your back (myth, biceps work hard); you need deadlifts for a big back (myth); incline bench set too steep (mistake, >45° shifts work to front delts, Rodríguez-Ridao 2020); bench: lifting the butt off the bench (mistake); lifting straps (worth it); lifting belts (worth it, don't weaken the core).

## Idea bank (not used yet — check accuracy before use)
### mistake
Squat: cutting depth on heavy days; knees caving — Rows: using the lower back to swing — Skipping warm-up sets before heavy work — Never tracking weights/reps — Same weight for months (no progressive overload) — Calf raises: bouncing out of the bottom — Pull-ups: half reps without dead hang — Shoulder press: arching the lower back hard — Curls: elbows drifting forward — Pushdowns: leaning over the bar and pressing — Warm-up: only cardio, no ramp-up sets
### versus
- Dumbbell vs barbell bench — Incline dumbbell vs incline barbell press — Close-grip bench vs dips for triceps — Pull-ups vs lat pulldown — Squat vs leg press for quads — Romanian deadlift vs lying leg curl for hamstrings (both work; do both) — Free weights vs machines for size (both work) — High reps vs low reps for size (both build muscle when hard) — Chin-ups vs pull-ups (chin-ups more biceps, both build lats)
### swap
- Skipping legs → 2 short leg sessions — Phone scrolling between sets → timed rests — Same rep range forever → mix heavy + moderate — Half reps → full range — Ego lifting → controlled reps — Random workouts → a set plan you progress — 5 min treadmill warm-up only → ramp-up sets
### worth
- Cable vs dumbbell lateral raises (both work) — Training to failure every set — Ab training if you have high body fat — Deload weeks — Mind-muscle connection cues — Hip abduction machine for glutes — Chalk — Lifting gloves (vs straps) — Knee sleeves
### myth
- "You need to bench to build a big chest" (dips/press variations work) — "Abs are made in the kitchen only" (both matter) — "High reps for definition, low reps for size" (both build muscle when hard; Schoenfeld 2017) — "You can't train the same muscle 2 days in a row" — "Bigger forearms need forearm-only training" — "Warm-up sets are a waste" — "Calves are pure genetics" (they grow with hard, full-range training) — "Wide grip = wider back" (CHECKED 2026-11-10: EMG evidence mixed, wide grip slightly higher lat activity in Andersen 2014 → do NOT use as a myth) — "You must lift fast to build power for size" — "Training to failure every set is required" (used) — "Leg day once a week is enough for big legs" (2x/week usually better).

## TREND LOG (keep ~20, newest last)
- 2026-11-11: Audience pains used: 'pulldowns but no back growth', 'how do I grow my inner chest?'.
- 2026-11-12: tryvolume: before/after flash 16x, bad-rep-then-fix 20x, muscle-diagram overlay 7x (gap: we never show the muscle hit). Pains used: 'how often should I train chest?', 'shoulders won't get wider'.
- 2026-11-13: tryvolume: before/after flash 17x, bad-rep-then-fix 20x, muscle overlay 6x, 'age named against body goal' 17x. Pains used: 'curls every week, arms still small', 'is a big back just deadlifts?'.
- 2026-11-14: tryvolume: bad-rep-then-fix 21x, before/after flash 17x, age-vs-goal 17x, muscle overlay 6x; 'This is not a good WARM UP' 130x outlier → warm-up mistakes reel next. Pains used: 'incline bench hits my shoulders', 'are straps/belts cheating?'.
- 2026-11-15: Own data: 'is it cheating?' debate opener beat every other reel on TT + IG; creatine 'water weight' fear and 'natural T' via sleep are top young-lifter questions. Pains used: 'will creatine make me look bloated?', 'how do I raise testosterone naturally?'.

- 2026-11-16: tryvolume: bad-rep-then-fix 21x, before/after flash 17x, age-vs-goal 17x, muscle diagram 7x (still our gap). Pains used: 'stuck on the same weight for weeks', 'how much protein do I really need?'.
- 2026-11-17: tryvolume fitness page leads with before/after flash (17x, 19 accounts). Own data: testosterone topic is our only motion reel to break 1k on IG. Pains used: 'how many sets should I do?', 'do T-boosters work?'.
- 2026-11-18: tryvolume: 'show the finished result in second 1' is the top pattern across all niches (8–20x); health 'one-image chart viewers zoom in and save' 17x; wellness 'Ranking ways to…' 1306x outlier. Pains used: 'does drinking kill my gains?', 'does body fat lower testosterone?'.
- 2026-11-19: tryvolume: fitness before/after flash 17x (18 accounts), health 'one-image chart viewers zoom in and save' 17x. 'Natty or not' steroid debate + low-carb vs low-fat are evergreen arguments. Pains used: 'are steroids really that bad?', 'why did I drop 2 kg in week one of keto?'.

- 2026-11-20: tryvolume: 'numbers on screen as proof' 20x, 'progress tracker stays on screen' 14x, before/after flash 17x; app outliers (Handler) are screen-recording demos; MyFitnessPal 'let's see how fast I can log my whole day' speed-run opener → future demo angle. Pains used: 'slept 5 h, train heavy?', 'my gym log is a mess in Notes'.
- 2026-11-21: tryvolume: physique-proof-first 22x, bad-rep-then-fix 21x, age-vs-goal 21x, before/after flash 17x (18 accts); no debate or app-demo format in the fitness top list. Pains used: 'I'm skinny fat — cut or bulk first?', 'when should I add weight?'.
- 2026-11-22: tryvolume (Nov 21, 714 posts): physique-proof-first 22x, bad-rep-then-fix 21x, age-vs-goal 21x, before/after flash 17x (19 accts), 'Strava numbers on screen as proof' 25x, progress tracker on screen 14x. Pains used: 'is pre-workout at night ruining my sleep?', 'can't afford a PT'.
- 2026-11-24: tryvolume fitness (23 Nov): bad-rep-then-fix 21x (9 accts), before/after flash 17x (16), vanity problem area in hook 16x (6), muscle diagram overlay 7x (18); Aubrium: 'food label breakdowns' top nutrition idea (76 creators, 35x), weight-loss meals 22x. Pains used: 'always hungry on a cut', 'eating clean but not losing weight'.

- 2026-11-29: aubrium/tiktok: high-protein breakfast swaps + 'same calories, more protein' plates are still a top nutrition reel idea; Sunday meal-prep moment. Pains used: 'hungry by 10 am after breakfast', 'squats every week, hamstrings still flat'.
- 2026-11-30: web: 2026 faceless nutrition guides still lead with 'what X kcal looks like' + hidden-calorie swaps; liquid calories = classic weight-loss lever (Chen 2009 PREMIER: cutting liquid kcal linked to more weight loss than cutting solid kcal). Pains used: 'my diet works all week but the scale won't move', 'I cook with olive oil, it's healthy'.

- 2026-12-01: web: late-night-eating myth is circulating again (Dec 2025–2026 explainers citing Vujović 2022: late eating raises hunger, but total calories drive fat loss) → myth-question reel with a couch-snack twist. Pains used: 'no food after 8 pm?', 'craving pizza on a cut'.
- 2026-12-02: web: 2026 weight-loss explainers keep leading with 'healthy snacks that stall fat loss' (granola, nuts = dense); December party grazing = 'bites don't count' trigger. Pains used: 'my healthy breakfast bowl', 'I barely eat but don't lose weight'.

- 2026-12-03: web: 2026 explainers keep calling restaurant Caesar salads 'healthier' while dressing + croutons push them past a burger; peanut butter as a 'protein food' is a common cutting mistake. Pains used: 'I order the salad and still don't lose', 'I eat peanut butter for protein'.

- 2026-12-04: web: 2026 TikTok fat-loss content keeps pairing alcohol with weekend calorie traps ('which alcohol is best on a cut' explainers); 'high protein without powder' food lists stay a top save idea. Pains used: 'I diet all week, then Friday drinks', 'can't hit protein without shakes'.
- 2026-12-06: web: 'high volume foods' and 'is popcorn good for a cut' are live TikTok search clusters; 2026 'fibremaxxing' food fad → fibre number on screen is a fresh angle for volume swaps.
- 2026-12-07: web: December = holiday-weight-gain explainers again (Yanovski 2000 NEJM: avg ~0.4 kg gained mid-Nov→Jan, mostly kept) → Christmas cookies / party food traps fit Fat Loss Traps; 'protein foods that are really fat foods' (cheese, nuts, PB) keeps circulating. Pains used: 'I eat cheese and nuts for protein', 'can I still have pasta on a cut?'.
- 2026-12-08: web: 2026 holiday-party guides keep listing cookies/mince pies as the top 'uncounted' December calories; Taco Tuesday = recurring weekday trigger with a clean lean-mince swap. Pains used: 'a few cookies at the office don't count', 'can I keep taco night on a cut?'.
- 2026-12-09: web: 2026 holiday guides put a full Christmas dinner at ~1,000–1,500 kcal and the whole day near 3,000–4,000; 'eating clean but always hungry' = top protein/satiety question. Pains used: 'can I have Christmas dinner on a cut?', 'I eat clean and I'm still hungry'.
- 2026-12-05: web: smoothie 'weight-loss recipes' remain a big TikTok search cluster (calorie-dense add-ins rarely counted); Saturday takeaway = the trap Alex can fix without giving it up. Pains used: 'I drink a smoothie for breakfast and still don't lose', 'can I still have burger night on a cut?'.

## STYLE v3 — MOTION EXPLAINER (current, approved by Presko 2026-11-14)
- Presko: "Now this is something, this is actually good." Old quiz/mascot style looked AI-made; real stock footage (Descript) was rejected ("slideshow of bad footage").
- Look: black #000000 + film grain, Anton headlines, Inter Tight captions, JetBrains Mono labels, ONE accent orange #FF6A1A, red #FF4B4B only for "bad". No mascot, emojis, glow, grid.
- Motion: mask/word/char reveals with expo easing, orange panel wipe, self-drawing lines/charts/rings, counters, camera punch only on hits, chapter counter "01 / 09".
- Retention: claim on screen at frame 0, payoff slams on its word, a new scene every 2–4 s, 24–28 s total, CTA "Save this…".
- Engine: engine/explainer_prep.py → engine/motion.py → sfx.py → music.py → render.py. Example: days/2026-11-14/example/cfg.json.

## Topic bank (motion explainers — famous gym topics; check facts before use)
- Warm-up vs static stretching before lifting — careful: 'stretching prevents injuries' myth is used; only the performance angle
- Steroids & fertility (risk only; NOT before 2026-11-23 — max 1 steroid/TRT/peptide reel per week)
- Peptides hype vs evidence (BPC-157: mostly animal data, unapproved) — RISKS ONLY
- Rep ranges: heavy vs light both build muscle near failure (Schoenfeld 2017 — check; not the used 'light weights' myth angle) → train exact weights
- Deload weeks: do you need them? (check evidence first)
- Warm-up sets before heavy lifts (ramp-up, tryvolume warm-up hooks trending)
- Beginner gains: why year 1 is magic
- Why your weight jumps 2 kg overnight (water, glycogen, salt)
- Plateau? The 3 reasons you stopped growing
- How muscle actually grows (tension, volume, recovery)
- Protein timing vs daily total (total matters most)
- Rest between sets: 2–3 min beats 1 min for growth (Schoenfeld 2016) — check vs used 'shorter rest' myth first
- Caffeine as pre-workout: what the evidence says (~3–6 mg/kg used in studies; no dosing advice)
- Ranking explainer: 'Ranking supplements by evidence' (creatine/caffeine/protein top; BCAAs, T-boosters, fat burners bottom) — tryvolume 'Ranking ways to…' trend
- Soreness: does DOMS mean growth? (soreness ≠ growth signal; check study)
- Cardio and gains: interference effect is small for most lifters (Wilson 2012 meta — check)
- Training frequency: 2x per muscle vs 1x when volume is equal (Schoenfeld 2019 — check)

Used motion topics: calorie deficit / crash dieting (example, 2026-11-14); creatine water myth + 3 g/day saturation + ~1 kg extra lean mass (Hultman 1996, Delpino 2022) (2026-11-15); sleep & testosterone, 1 week of 5 h = −10–15% (Leproult 2011) (2026-11-15); progressive overload — adding reps ≈ adding weight, 38 trained lifters 8 wk (Plotkin 2022, PeerJ) (2026-11-16); protein ceiling ≈1.6 g/kg/day, upper 2.2 (Morton 2018, 49 RCTs) (2026-11-16); weekly training volume, <5 vs 5–9 vs 10+ sets/muscle/week = 5.4 / 6.6 / 9.8% growth (Schoenfeld 2017, 15 studies) (2026-11-17); T-boosters, 50 products, 90% claim, ~1 in 4 ingredients with data showing a rise, >60% no data, 13 over upper limits (Clemesha 2020, WJMH) (2026-11-17); alcohol after training, ~12 drinks after lifting+cardio = −24% muscle protein synthesis even with 25 g whey, −37% without protein, 8 active men (Parr 2014, PLoS One) (2026-11-18); body fat & testosterone, aromatase converts T→estrogen, 24-study review of men with obesity: diet weight loss raised total T, more weight lost = bigger rise (Corona 2013, Eur J Endocrinol) (2026-11-18); steroids & heart RISK ONLY (Baggish 2017) (2026-11-19); carbs & fat loss, DIETFITS (Gardner 2018) (2026-11-19); sleep loss & performance, 69 publications / 959 people, −7.56% overall, late restriction (waking early) −7.39% sig. vs early −5.85% n.s., ~−0.4% per hour awake (Craven 2022, Sports Med) → check-in + readiness (2026-11-20); skinny fat: cut or bulk? → recomp for new lifters (Barakat 2020, Strength Cond J) → Snap protein left, short debate (2026-11-21) [covers bulking vs cutting vs recomp too]; caffeine timing & sleep, 400 mg 6 h before bed = >1 h less total sleep, 12 sleepers, unnoticed (Drake 2013, J Clin Sleep Med) → check-in + readiness, short debate (2026-11-22)

## STYLE (old cloud quiz engine — RETIRED 2026-11-14, kept for reference)
- engine/skel.html = quiz template in brand look: ink #0A0C10, volt #C6F24E, aqua #47D7E8, red #FF4D5E; mascot in volt tank; word-pop captions; FALSE stamp; countdown ring; 2-bar chart or verdict chip per myth.
- Hook on screen ≤ 2 short lines at ~96–110 px (3 lines max) — check frame 0.3 s for overflow.
- STYLE LOG (newest last):
  - 2026-11-08: robust audio alignment (prep.py dynamic programming over pauses); Instagram Story generator (story.py).
  - 2026-11-09: story.py takes optional "a"/"b" button labels (e.g. FINE / MISTAKE for mistake stories); sub text already gets 👀 appended — don't add it to "sub".
  - 2026-11-11: verdict chips > ~18 chars (SIT TALL, ELBOWS DOWN / TRAIN THE WHOLE CHEST) touch the right edge → keep chip text ≤ 14 chars. Don't invent chart numbers; verdict-only if no study value.
  - 2026-11-12: hook 'CHEST ONCE A WEEK.' at 96 px touched both edges → 84 px. Swap format renders fine with default KEEP / SWAP IT buttons.
  - 2026-11-10: items button labels > ~9 chars (e.g. BOTTOM HALF) overflow the right edge → keep a/b labels short (FULL / STRETCH). Hook 92 px with a long 2nd line touches the edges → 84 px.
  - 2026-11-13: end card 'COMMENT 1 OR 2' text sits over the mascot's head (all formats) → engine fix candidate (move comment line above the mascot or mascot lower).
  - 2026-11-14: FIXED — build.py end-card comment line moved from top 740 → 535 (between the question and the buttons); clear of the mascot. Item card text ~28+ chars wraps one word onto line 2 ("ARE LIFTING STRAPS WORTH / IT?") → keep `myths` short for worth reels ("Lifting straps").


## Weekly reviews (Sunday, newest first — what worked, what flopped, 1 content change + 1 product idea)
### Week ending 2026-12-06 (Chief Marketing Agent)
- **Numbers (14 posts 11-29..12-05, IG at 13 h–7 d):** IG 14,470 views (avg 1,034; last week 667), TikTok 8,967 (avg 641; last week 591). Followers IG 18 → 20 (+2), TikTok 39 → 40 (+1) → North Star +3 (same as last week). Waitlist sign-ups: 0 (12 days, no early-ig / early-tt rows). Web app 7 d: 2 visitors tagged ref=ig + 5 untagged, so some IG traffic may still hit the old /app/?ref=ig link instead of early/?src=ig.
- **Worked:** named-food question hooks on food.html: protein 150 g 1,626 (11 saves), beers vs pizza 1,499, burger night 1,423 (13 h), drinks 1,401, pizza vs wrap 1,311 (7 saves+shares), bites 1,308. 20:30 food reels at ≥37 h: 277 / 1,045 / 1,308 / 1,299 / 1,626 vs 20:30 training ~180 → the week's test is a KEEP for IG. 2 of 3 CTA reels cleared 1.2k, so the CTA line isn't the problem.
- **Flopped:** 'Same X. N kcal apart' openers (oil 277, yogurt bowl 135, 52–70% skip). Saves: 2.3 saves+shares per 1k IG views (target 6). TikTok stays ~600–650 whatever we post, and views still don't turn into follows or bio clicks (TT profile views 0).
- **1 content change (next week):** every 2nd reel ends on one save-worthy list or plan (a full protein day, a swap list, a meal-prep box with grams) and says 'Save this for …' out loud. That's the shape of our most-saved reel. Keep named-food question hooks and never open with 'Same X. N apart'.
- **1 product idea for Presko:** a 'Swap finder' in the app: snap a meal → Forge shows a same-calorie swap with more protein or volume (exactly what the reels do). It gives the 1-in-5 Forge reel a real 'aha' screen to record. **Also urgent:** check that the IG bio link is early/?src=ig and not the old /app/?ref=ig, since tagged IG visitors are still landing on /app.

### Week ending 2026-11-29 (Chief Marketing Agent)
- **Numbers (11-23..28 posts):** IG 7,337 views on 11 reels (avg 667), TikTok 7,678 on 13 posts (avg 591). Followers IG 16 (±0), TikTok 38 → 39 (+1). Waitlist sign-ups: 0 (no early-ig / early-tt rows). Web app 0 visitors on most days. North Star (new followers/week) = +1.
- **Worked:** 18:00 food comparisons on IG (avg ~1,050: hidden calories 1,294, fruit vs donut 1,266, weekend trap 1,485). The weekend trap got 5 saves + 16 shares on IG and 26 likes + 3 shares on TikTok, so a personal sum ('your weekend') is the most shareable thing we made. 'X vs Y, not the same' (RDL vs deadlift 1,278) is the only training reel that travels.
- **Flopped:** 20:30 training reels on IG (5 of 6 at 151–169, 46–68% skip); 'How to X in 5 steps' and lists give no reason to stop. Zero sign-ups: reach is not turning into followers or link clicks (TT profile views ~0).
- **1 content change (next week):** 20:30 only gets a contrast reel ('X vs Y, not the same' / 'X barely grows Y'); if none is ready, run a second food/fat-loss reel there (Fat Loss Traps #02, liquid calories, oil pour). Every food reel keeps one number worth saving on screen.
- **1 product idea for Presko:** give the early-access page a reason to sign up today, e.g. a free 'high-protein day' list (the foods + grams from our reels) unlocked by joining the waitlist. Also check that both bios really link to early/?src=ig and ?src=tt: 0 rows in 5 days means we can't tell whether the link is broken or just unclicked.

### Week ending 2026-11-22 (Chief Marketing Agent)
- **Numbers (7 d):** ~50 web visitors (IG-tagged 4, FB-tagged 3 in its first day, ~43 untagged) → 20 reached sign-in → 4 sign-ups → 3 saw the paywall → 0 checkout clicks; Pro count 1 (unverified, no checkout logged). Target was 300 visitors / 30 sign-ups / first Pro → missed by ~6x on visitors. Reels: IG ~110–220 per motion/app reel (only protein 647 and sleep & T 1,384 broke 500); TikTok flat 600–760.
- **Worked:** Facebook with a clickable ?ref=fb link (3 visitors on day 1 with ~0 reported views); the 2 sign-ups came on the first debate + FB day. Personal-stakes topics (sleep & T, protein) are the only motion reels that travel on IG.
- **Flopped:** app-first reels on IG (113–154, 62–66% skip) — debate endings didn't fix it; the skip is in the first 3 s, before the app or debate appears. Untagged traffic (~85%) means most visitors still can't be attributed.
- **1 content change (next week):** rebuild our proven IG winner — '2 gym myths: true or false?' (1.5–2.7k IG, 26–40% skip) — in the black/orange motion look, with the app turn only in the last 5 s. Keep 1 app-demo reel per day at 17:00.
- **1 product idea for Presko:** let visitors see their first plan (check-in → today's workout) BEFORE creating an account and ask for sign-up only when they save — 80% of visitors stop at the sign-in screen. Also: check why bio-link traffic arrives without ?ref (~43 untagged visitors).
