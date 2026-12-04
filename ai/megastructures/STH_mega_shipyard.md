# Major Shipyard

- **Type:** Megastructure
- **ID:** `STH_mega_shipyard`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_mega_shipyard](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_mega_shipyard)

## Description

A shipyard is a type of facility where starships can be built, repaired, or refitted.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 800 days
- **Entity:** `naval_shipyard_section_entity`
- **Construction entity:** `naval_shipyard_section_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_shipyard_background`
- **File:** `STH_shipyards.txt`

## Prerequisites (1)

Technologies required:

- [Large Scale Space Manufacturing](https://www.stnewhorizons.org/ai/tech/tech_starbase_3.md) (`tech_starbase_3`)

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +500 Minerals
  - +150 Alloys
  - +200 Energy Credits
  - +35 Unity
- **Upkeep:**
  - +2 Energy Credits
  - +2 Dilithium
  - +2 Trained Officers

## Modifiers (effects while it exists)

- **Station Modifier:**
  - +5 Shipyard Capacity
  - +33% Shipyard Build Speed
  - -25% Shipyard Build Cost

## Potential (when it appears as an option)

- **None of these:**
  - Country flag *"sth_mega_shipyard_cooldown"* is set
  - Graphical Culture: Borg 01
  - Graphical Culture: Borg 02
  - Graphical Culture: Borg Blue 01
  - Graphical Culture: Undine 01
  - Is Borg Empire: **yes**
  - Country type is **Great House**
  - Is a Fallen Empire

## Possible (conditions to build)

- *(On fail) \[object Object\],\[object Object\]*
- *(On fail) \[object Object\],\[object Object\]*

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
custom_tooltip_fail = {
    text = requires_inside_border
    is_inside_border = from
}
custom_tooltip_fail = {
    text = requires_no_existing_shipyard
    NOR = {
        has_megastructure = STH_mega_shipyard
    }
}
```

## On Build Complete (what happens when finished)

- **The source:**
  - Set country flag *"sth_mega_shipyard_cooldown"* (5475 days)
- **The source's source:**
  - **If the following is true:**
    - The planet exists
    - **The planet:**
      - Has Carrier Flag: Sol Earth
  - **Then do:**
    - **Randomly choose one of:**
      - **50:**
        - Rename to **"San Francisco Naval Yards"**
      - **50:**
        - Rename to **"Riverside Shipyard"**
  - **Otherwise, if:**
    - The planet exists
    - **The planet:**
      - Has Carrier Flag: Sol Earth Luna
  - **Then do:**
    - **Randomly choose one of:**
      - **33:**
        - Rename to **"Copernicus Ship Yards"**
      - **33:**
        - Rename to **"Luna Shipyards"**
      - **33:**
        - Rename to **"Tranquility Base Shipyards"**
  - **Otherwise, if:**
    - The planet exists
    - **The planet:**
      - Has Carrier Flag: Sol Venus
  - **Then do:**
    - **Randomly choose one of:**
      - **50:**
        - Rename to **"Sol II shipyard"**
      - **50:**
        - Rename to **"Ishtar Station"**
  - **Otherwise, if:**
    - The planet exists
    - **The planet:**
      - **Any one of:**
        - Has Carrier Flag: Planet Antares Prime
        - **The star system:**
          - Star flag *"star_beta_antares"* is set
  - **Then do:**
    - **Randomly choose one of:**
      - **50:**
        - Rename to **"Beta Antares Ship Yards"**
      - **50:**
        - Rename to **"Antares Ship Yards"**
  - **Otherwise, if:**
    - The planet exists
    - **The planet:**
      - Has Carrier Flag: Planet Andoria
  - **Then do:**
    - Rename to **"Andoria Prime Shipyard"**
  - **Otherwise, if:**
    - The planet exists
    - **The planet:**
      - Has Carrier Flag: Planet Vulcan
  - **Then do:**
    - Rename to **"40 Eridani A Starfleet Construction Yards"**
  - **Otherwise, if:**
    - The planet exists
    - **The planet:**
      - Has Carrier Flag: Proxima
  - **Then do:**
    - Rename to **"Proxima Maintenance Yards"**
  - **Otherwise:**
    - **Rename:**
      - Key: \[This.Planet.GetName\] Fleet Yards
      - Variable String: \[This.Planet.GetName\]

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `fed_ent`
- `federation`
- `generic_01`
- `generic_02`
- `generic_03`
- `generic_04`
- `generic_05`
- `klingon`
- `mammalian_01`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `sth_mega_shipyard_cooldown`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
