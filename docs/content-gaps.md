# Content still needed

What the brief asks for but doesn't include, what the site does in the meantime, and where the real thing goes.

## Before launch

### Women's stories

The brief asks for a photograph, narrative and quote for each of the eleven women, from the coffee-table book. Only names and cities were supplied. Each woman has her own page at `/impact/stories/{name}`, which shows those and says the rest will follow.

To complete one, put her photograph in `public/stories/` and add `narrative`, `quote` and `photo` in `src/content/stories.ts`. All three go in together; the tests fail on a half-finished story. The page then shows them, her quote appears under her stone on the impact page, and search engines can index it.

### Four cities

The brief says 18 cities without naming them. The map marks 14 and says so.

| Source                        | Cities                                                                                    |
| ----------------------------- | ----------------------------------------------------------------------------------------- |
| Presence map on evencargo.in  | Delhi, Noida, Chandigarh, Ludhiana, Ajmer, Jodhpur, Udaipur, Ahmedabad, Nagpur, Hyderabad |
| Cities in the women's stories | Indore, Beed, Cuttack                                                                     |
| Press coverage                | Jaipur                                                                                    |

The last two rows are inferences and need confirming. Surat and Bhubaneswar are left out because the brief names them only as places studied with GIZ.

Edit `src/content/cities.ts`. The "14 of the 18" note updates itself.

### Partner logos

The brief asks for approved logos. None were supplied, so partner names are set as number plates. The names come from the brief and evencargo.in. No government partner is listed, because neither source gave one to use.

Names are in `src/content/organisation.ts`. Please check that each partner has agreed to be shown.

## Worth improving

- **Photographs.** The ones from evencargo.in are at most 720px wide, and some stills are cut from the delivery film. Originals would be sharper. Check that the women pictured have agreed to their use here.
- **Map outline.** The source predates 2019 and draws Jammu & Kashmir and Ladakh as one area. Have the outline checked before publishing.
- **Older figures.** Some numbers on evencargo.in differ from the brief. This site uses the brief's throughout.
- **Repeated figure.** The brief gives 89% twice, as family income growth and as family earnings growth. Both are kept as written.
