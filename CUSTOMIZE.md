# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this yacht charter website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/New_York>
Spelling and currency: <e.g. en-US, USD>
Your boat's name, length and rig: <e.g. Petrel, a forty-foot sloop with one mast>
The most guests one booking allows: <e.g. six>
Where she is kept, as latitude and longitude: <e.g. 41.4871, -71.3180>
What to bring and what to leave ashore: <e.g. a warm layer; no heels>
What you do when there is no wind or too much: <e.g. a later start, another day, nothing to pay>
How people find the boat on the dock: <e.g. the end of the wharf, two wooden steps>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, beside the button, where the boat is kept
   - The chart: heading, text, courses
   - The boat: heading, text, six notes
   - Sails and prices: heading, text
   - Sunset: heading, text, service
   - What to bring: heading, first list, bring, second list, leave ashore
   - The weather call: heading, text, no wind: title, no wind: text, good wind: title, good wind: text, too much wind: title, too much wind: text
   - Questions: heading, questions
   - Booking: heading, text
   - The dock: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page makes no claim about safety, insurance, licences or the skipper's experience. If your area requires you to show a captain's licence, a passenger limit or insurance details, add them in your own words.
- The chart is drawn for this page and its places are invented. It says “Not for navigation” in sight, and so must yours.
- Six guests, forty feet and the toilet on board are this demo's facts. Change them to your own boat before you publish.
- The sunset times are calculated for the position in the Website tab. They are a good guide for planning, not an official table.
- Every price is for the whole boat and is paid at the dock. The page never suggests paying online.
- A booking is a request until you confirm it, and the page says so on the first screen.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. Each sail is one line, in the order of the dashboard. The three courses and the sunset timetable look a service up by its name, which you write in the Website tab; if a name no longer exists, that course keeps its words and leaves out the price. A line starting with “Good for:” in a description is shown in sand.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Put your dock's position in the Website tab (First screen). The coordinates, today's sunset and the cast-off times follow from it. Leave it empty and all three disappear.
- In the Website tab (The chart), write the name of one of your services for each course. Its length, price and Book link come from the Services page.
- Write your captain's licence, passenger limit and insurance where your local rules ask for them. The site does not claim any of these for you.
- Have your own words about weather, cancelling and children checked against your insurance.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Requests wait for you to confirm them (Bookings → Confirm or Decline); switch on instant confirmation in Booking policies if you prefer.
