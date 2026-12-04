# Move the Great Link

- **Type:** Megastructure
- **ID:** `STH_great_link_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_great_link_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_great_link_0)

## Description

The Great Link is a unique and complex biome composed of a countless number of our gods, intertwined. When needed, in times of great effort and secrecy, we can relocate them to create the Link anywhere, on a different planet. Our new home will never be the same.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 720 days
- **Upgrade From:** none in the data
- **File:** `STH_great_link.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +100 Unity

## Modifiers (effects while it exists)

- **Country Modifier:**
  - +10 Base Intel

## Potential (when it appears as an option)

- Country flag *"the_dominion"* is set
- Has researched **The Great Link Acorn** OR Is AI-controlled

## Possible (conditions to build)

- starbase exists
- *(On fail) \[object Object\],\[object Object\]*

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip_fail = {
    text = requires_inside_border
    is_inside_border = from
}
```

## On Build Complete (what happens when finished)

- **The source:**
  - **Every Planet Within Border:**
    - **Where:**
      - Planet class is **The Great Link**
    - Change Pc: Class M-O (Temperate)
    - Rename to **"Discarded Link"**
    - Demolish: **The Great Link**
    - Build: **Administration Complex**
    - **Every Owned Pop Group:**
      - **Where:**
        - Has trait **Shapeshifter**
      - Kill Single Pop: **yes**
- **The source's source -> The planet:**
  - Change Pc: The Great Link
  - Rename to **"The New Link"**
  - Clear Deposits: **yes**
  - Add deposit: **Endless Pool**
- Remove Megastructure: Fromfrom

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
