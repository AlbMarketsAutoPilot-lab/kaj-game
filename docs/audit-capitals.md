# Capitals audit (Part B, number 2)

Report only: nothing is changed in the game. Checked on 2026-12-30.

**Sources:** Wikipedia "List of national capitals"; the country list inside flag-icons 7.10.0 (the game's flag set); mledoze/countries (the
game's country data); for Bolivia the constitution, article 6; for South Africa its foreign ministry (dirco.gov.za). The US State Department list
could not be opened (it refused the request).

## The 10 capitals in `MORE_CAPITALS` (`src/web/countries.ts:20`)

| Country | In the game | Result |
|---|---|---|
| Andorra | Andorra la Vella | correct |
| Bolivia | Sucre (government in La Paz) | correct |
| Djibouti | Djibouti | correct (all sources write "Djibouti") |
| Guatemala | Guatemala City | correct |
| Kuwait | Kuwait City | correct |
| Luxembourg | Luxembourg | correct (Wikipedia: Luxembourg; flag-icons: Luxembourg City) |
| Mexico | Mexico City | correct |
| Panama | Panama City | correct |
| Singapore | Singapore | correct (a city-state) |
| South Africa | Pretoria, Cape Town and Bloemfontein | correct |

## Found on the way

Monaco, San Marino and Vatican City have a flag but no capital in the country lists. The sources give Monaco, San Marino (City of San Marino) and Vatican City.

## Kosovo, Palestine, Western Sahara: names only (owner, 2026-12-30)

They stay as they are: no flag, no capital, no questions about them.

They are only names in the country rows of the area details and the end-of-turn popup; no question asks about their flag or capital.
Flags for all three are in flag-icons 7.10.0 (MIT), the set the game already uses.

| | Capital in the sources | Status in the sources |
|---|---|---|
| Kosovo | Pristina (all three) | independent in fact; claimed by Serbia |
| Palestine | Ramallah (flag-icons, mledoze); Wikipedia: Ramallah in fact, East Jerusalem claimed | non-member observer state at the UN |
| Western Sahara | Laayoune / El Aaiún | disputed between Morocco and the Sahrawi Republic |
