# dyson_sphere_5

- **Type:** Megastructure
- **ID:** `dyson_sphere_5`
- **Listed in:** [Megastructures > Vanilla megastructures (hidden by default on the wiki page)](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=dyson_sphere_5](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=dyson_sphere_5)

Note: the game's localisation gives this entry the name `%N/C%` (a placeholder or text filled in by the game at runtime), which the interactive wiki shows as is; this page uses the ID as its title.

## Stats

- **Origin:** Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)
- **Build Time:** 3600 days
- **Entity:** `dyson_sphere_phase_05_entity`
- **Construction entity:** `dyson_sphere_part_4_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_dyson_sphere_background`
- **File:** `01_dyson_sphere.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +10000 Alloys
- **Produces:**
  - +4000 Energy Credits

## On Build Complete (what happens when finished)

- **The source:**
  - Set country flag *"has_built_or_repaired_megastructure"*
- **Every System Planet:**
  - **Where:**
    - Planet class is **Class A (Geoactive)** OR Planet class is **Class N (Hot Reducing)**
  - Change Pc: Class D (Dwarf Planet)
- **Every System Planet:**
  - **Where:**
    - Planet class is **Class D (Geomorteus)**
  - Change Pc: Class C (Geoinactive)

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`dyson_sphere_N`, usually the construction stages in order): [Dyson Sphere Site](https://www.stnewhorizons.org/ai/megastructures/dyson_sphere_0.md) (`dyson_sphere_0`) -> [`dyson_sphere_1`](https://www.stnewhorizons.org/ai/megastructures/dyson_sphere_1.md) -> [`dyson_sphere_2`](https://www.stnewhorizons.org/ai/megastructures/dyson_sphere_2.md) -> [`dyson_sphere_3`](https://www.stnewhorizons.org/ai/megastructures/dyson_sphere_3.md) -> [`dyson_sphere_4`](https://www.stnewhorizons.org/ai/megastructures/dyson_sphere_4.md) -> **this entry** (`dyson_sphere_5`)

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `has_built_or_repaired_megastructure`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
