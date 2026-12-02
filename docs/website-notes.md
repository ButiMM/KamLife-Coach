# Website notes

Builder notes moved out of the served website files (2 Dec 2026), so visitors cannot read them with view-source. Keep notes here, never in client/public.

## client/public/pay/app.js

- Company payment details: edit a value here once to update its display and Copy button.

## client/public/pay/index.html

- Sentence case, no tracked capitals or dotted taglines (same as the start page).
- Pay page in the same look as the website (22 Nov 2026): serif headlines, warm grey ground, navy price card, WhatsApp-green button with the WhatsApp icon. Bank details and their Copy buttons are unchanged.

## client/public/plan/app.js

- Client picks where they train and how many days a week: that programme shows, every day of it.

## client/public/plan/index.html

- Plan page in the same look as the website (22 Nov 2026).

## client/public/plan/programmes.js

- KamLife standard programmes: 4-day upper/lower, 3-day and 2-day full body, the same for men and women.
- Every muscle is trained on at least 2 days a week. Keys are <setup>-<days>. One source: the Copy Kit is built from the same list.

## client/public/start/app.js

- Open or full is set by the founder in Railway (KAMLIFE_SPOTS=full), no code change: /api/spots says which.
- If that can't be read, the page stays open; the founder still chooses who starts.
- Add only real client quotes with permission. No sample or placeholder quotes.
- Each entry requires {firstName, quote, consent: true}; at most two are shown.
- Real client wins, used with each client's yes (founder confirmed 17 Nov). `win` is the result in our words;
- `quote` is only ever her exact WhatsApp words; `said` says where a win without exact words came from.
- No first name: shown as "KamLife client".
- Supply the real public Channel URL to enable the starter follow button. Never a chat number.
- true: people not training yet, or on-and-off and needing consistency help, can message the coach (tagged C).
- Set to false when the inbox is flooded: they then get the free 14-day starter instead.
- Optional founder-supplied image only. Leave blank until consented asset is available.
- Founder-supplied image, restored at their request.
- Safety takes precedence. These training profiles get a self-serve first step, never coach contact.
- Flood mode only: when OPEN_TO_STARTERS is false these profiles get the free starter instead of coach contact.
- "Just exploring" is context, not a rejection: their message tells the coach they are still exploring.
- 28 Nov (founder): everyone who wants to start reaches the coach. Only "not ready to make changes" is not routed to him.
- Goal and perceived cause are context, never rejection criteria.
- Regular home/gym trainees can still qualify when they need consistency support.
- A/B are context tags only; both receive exactly the same contact route.
- Not training consistently yet: the free starter and the Channel come first; the committed can still
- choose to message the coach (tagged C) while spots are open. Nobody is turned away.
- Not training yet, or on and off: they message the coach like everyone else (tag C tells him where they're starting from).
- Workout plan only: still to the coach (tag T), who can talk food through with them.
- Who she is, first line of her WhatsApp message (19 Nov: the founder couldn't tell name, gender, age or country from a lead).
- Landing (22 Nov 2026 rebuild): designed as one page. Photos are the page; every start button is
- WhatsApp green with the WhatsApp icon and says "Start on WhatsApp"; orange is the brand accent. Sections alternate white, warm grey and navy.
- Every start button looks like WhatsApp (green + the WhatsApp icon), because that's where KamLife happens.
- signedAs: how a client asked to be named in full (e.g. "Ms Ndlovu"); otherwise her first name, or "KamLife client".
- An example day in the coach's own words (not a client's chat): real food, a takeaway handled, the why behind each reply.
- The coach himself (founder photo, his consent). Words are his facts only: no qualification claims.
- Founder is not a medical professional: anyone with a managed condition or prescribed medication keeps their doctor in charge of it.
- No health- or age-derived result is transmitted: MEDICAL and GUARDIAN share the OTHER counter.
- Client results (photos and clips shared with the client's WhatsApp yes), shown full width down the page in this order.
- Order (21 Nov): the two strongest first, then the bigger-body "Aim for Progress" result and the man, so visitors see different people early.
- The first screen shows this client (her yes covers the website); she isn't repeated in the results below.
- seq: the clip plays before, then after (one label); otherwise before is on the left, after on the right.
- Anyone who can end up messaging the coach (fit, priority list, or a starter offered "Message the coach") says who they are first.
- The phone's own back button steps back one screen instead of leaving the site.

## client/public/start/index.html

- No capital-letter labels or dotted taglines: sentence case reads as a person, not a template.
- KamLife start page (22 Nov 2026 rebuild). Designed as one page: client photos are the page, an elegant serif for headlines and Archivo for reading, orange as the brand accent, and every start button in WhatsApp green with the WhatsApp icon. White, warm grey and navy sections alternate. One orchestrated motion moment (the hero photo pushes in slowly); results settle as you scroll to them. Reduced motion and data saver turn it off.
- Start buttons: WhatsApp green with the WhatsApp icon, so people know they land on WhatsApp. The green is darkened from WhatsApp's #25D366 so white text stays readable.
- Hero: one client transformation, full screen, the line and the button over it.
- Results: one dark, continuous gallery. Photos run edge to edge on a phone with a hairline between them, Before / After sit on the photo itself, so there are no white strips. Three across on a computer.
- Training hard: the gym clip behind the words.
- Client wins in their own words.
- The coach.
- Steps are a sequence, so they're numbered.
- 90 days.
- Price.
- Channel: a quiet link, not another button.
- FAQ.
- Example WhatsApp day: what the coaching looks like before anyone starts.
- Sticky start bar on phones, once the hero has scrolled away.
- Question and result screens use the same headline face as the landing.
