# Design: Fathom

A private sailing charter with one boat and one skipper: Meridian & Wake, Newport, Rhode Island. The boat is called Petrel.

## Idea

**From above. One small boat on a lot of water.** Most charter websites sell the deck. This one sells the space around it. The first screen is a photograph taken straight down: dark water, a long curved wake, and one white sloop in the corner. Everything that follows is something a sailor would actually look at: a chart, the boat from the side, a price list, the time of sunset, the planks of the deck, three kinds of sea, the dock lines.

It must also survive sailors. The same boat is in every picture (white hull, varnished coamings, wooden mast, teak deck, one headsail and one mainsail). Horizons are level. On the chart the courses can really be sailed: the wind is in the southwest, so she goes out south on one tack and west on the other, never straight into it, and her sails swing to the right side on every leg.

## Colour

| Name | Value | Role |
| --- | --- | --- |
| Abyss | `#06283d` | Text, dark sections, the header, buttons on pale ground |
| Chalk | `#f4f6f5` | Page ground, deep water on the chart, text on dark |
| Shelf, shoal, shallow | `#eaf2f1` `#d8e9e7` `#bcdad7` | The chart's water, paler or greener with depth, and the booking window's summary |
| Sand | `#e9c89b` | The accent: Book, the highlighter on the chart, cast-off times. Always with abyss text. The owner can change it |
| Land | `#eedfc4` | The chart's land only |
| Soft | `#1f3f52` | Reading text on chalk |

Large areas belong to photographs, chalk and abyss. Sand is small and always means “choose this” or “this one is yours”.

## Type

- **Julius Sans One**: headings, sail names, the name in the footer. Thin, wide capitals, set large (up to 20vw on the first screen) and tight. Never below 24 px except the name in the header, the words beside the boat and names on the chart.
- **Reddit Sans**: everything that is read. 16–19 px, 15 px for notes, figures aligned in tables.

## Composition

1. **First screen.** The headline crosses the water in two lines, and its last three words are small and lie beside the boat. Her position and today's sunset are worked out for the dock, not typed. On phones the boat sits in the lower third with both facts beside her.
2. **The chart.** One framed sheet. The words, the choice, Book and the slider stand in the chart's own open water.
3. **The boat.** The side view as wide as the screen, six notes on hairlines. On phones the picture is enlarged and the notes are numbered.
4. **Prices.** A dark list with very large names. The wheel, with a guest's hands on it, stays beside it while the list is read.
5. **Sunset.** The heading is today's time, set in the sky, over a small timetable: when to cast off on five coming Saturdays.
6. **What to bring.** Written on the deck, one line to a plank. One measure (`--plank`) sets the planks and the text.
7. **The weather call.** Three seas side by side, the good one twice as wide.
8. **Questions.** The one plain section, on purpose.
9. **Book.** Dusk from above: the first screen again, at anchor, with one light on.
10. **The dock.** The dock lines from above, and the address and hours laid on the empty planks.

## Signature

Choose one of three courses and the boat sails it: the line is drawn, a sand highlighter follows her, the numbered sights fill as she passes them, and her mainsail and headsail are set for the wind on each leg. A slider moves her by hand and says how long she has been out, from the real length of the sail. It is made of ordinary radio buttons and a range input, so it works with a keyboard and a screen reader, and the sentence and list beside it say everything the drawing says. The chart is invented and says so, with “Not for navigation.”

## Motion

The chart is the one moving thing. On the first screen the picture drifts about 9 % of the screen height while you scroll, where the browser supports scroll timelines. With reduced motion nothing drifts, and choosing a course shows it finished.

## What not to do

- No second boat, no other hull colour, no stock picture of a different yacht. A sailor sees it at once.
- No straight lines into the wind on the chart. South or west is as high as she points.
- No labels above headings, no icons, no rounded corners, no shadows except the one under the coil of rope, which lies on the deck.
- No text on the sunlit side of a photograph. Words go on quiet sky, dark water or empty planks.
- Do not fill the water. Empty water is the design.
- No promises about safety, licences or experience on the page unless the owner writes true ones.

## Review rounds

**1. First full page.** Weak: “Book” printed over the length in short price rows; the price photograph cropped the guest's hands away; the sunset text promised half an hour that the timetable did not give; on phones the closing text ran over the boat, the couple at sunset was cut in half, and the six notes had lost their margin; the dock section ended in an empty strip; the first course on the chart sailed straight upwind. Changed: all of these. Courses redrawn as tacks and reaches, cast-off times rounded to the nearest half hour and the sentence corrected, the wheel shown whole and held beside the list, the sky carried up behind the sunset heading on phones.

**2. Tablets, large screens and the chart in use.** Weak: on tablets the heading lay over the chart and the longest course was cut off; the boat mark was too small to show her sails and stood on a number; place names were crossed by lines; the slider was a screen away from the boat it moves. Changed: two tablet layouts of their own, a larger boat that rests clear of the numbers, names moved, the slider placed in the open water under the words.

**3. Final pass: every size from 320 to 1920, long names, the booking window, the demo bar.** Weak: at 1200 px the slider ran into the chart's frame; the demo bar covered the last line of the phone menu, and after the first repair the menu sat too high; the highlighter covered only the second line of a two-line name; three phone targets were under 44 px; one place name touched a course; three depths were deeper inshore than in open water; single words hung at the ends of short texts. Changed: the desktop chart starts at 1280 px, the menu stands just above the bar, the highlighter follows each line, the targets are 44 px, the name moved, the depths corrected, short texts are balanced, and the closing text steps aside when online booking is switched off.

**Score: 9/10.** The first screen, the chart and the deck list carry it. The weakest point: the chart is the signature, but on a phone it takes a full screen of reading before the boat moves, and its place names are small there.
