# Helix

- **Type:** Megastructure
- **ID:** `STH_helix_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_helix_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_helix_0)

## Description

Helixes are space habitats capable of housing a number of Pops and Buildings. Expansion is achieved through the attachment of additional cell units.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 900 days
- **Construction entity:** `orbital_habitat_entity`
- **Upgrade From:** none in the data
- **File:** `STH_helix.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +500 Minerals
  - +200 Alloys
  - +200 Supplies
  - +300 Food
  - +300 Trained Officers
  - +75 Unity

## Potential (when it appears as an option)

- Country flag *"suliban_cabal"* is set

## Possible (conditions to build)

- *(On fail) \[object Object\],\[object Object\]*

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip_fail = {
    text = requires_inside_border
    is_inside_border = from
}
```

## On Build Complete (what happens when finished)

- Set star flag *"helix_built"*
- **Spawn Planet:**
  - Class: Helix
  - Location: Fromfrom.Planet
  - Orbit Location: **yes**
  - +45 Orbit Angle Offset
  - +9.899 Orbit Distance Offset
  - `size = 12`
  - Has Ring: **no**
  - **Init Effect:**
    - **Rename:**
      - Key: \[FROM.from.planet.GetName\] Helix
      - Variable String: \[FROM.From.Planet.GetName\]
    - **Set Planet Entity:**
      - Entity: Orbital Habitat Entity
      - Graphical Culture: Suliban 01
    - **Set Surveyed:**
      - Surveyed: **yes**
      - Surveyor: FROM
    - Transfer ownership to: The source
    - **Create Pop Group:**
      - Species: From.Species
      - `size = 100`
    - Add district: **\[Object Object\],\[Object Object\]**
    - Set Carrier Flag: Megastructure
    - Set Carrier Flag: Habitat
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Megastructure
  - Set Carrier Flag: Sulibam Helix Built
  - **If the following is true:**
    - Has Orbital Station: **yes**
  - **Then do:**
    - **Spaceport:**
      - Dismantle: **yes**
- Remove Megastructure: Fromfrom

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `borg_01`
- `borg_02`
- `borg_blue_01`
- `borg_orange_01`
- `borg_purple_01`
- `borg_red_01`
- `borg_yellow_01`
- `mammalian_01`
- `suliban_01`
- `undine_01`
- `voth_01`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `helix_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
