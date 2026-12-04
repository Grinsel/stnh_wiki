# dyson_sphere_restored

- **Type:** Megastructure
- **ID:** `dyson_sphere_restored`
- **Listed in:** [Megastructures > Vanilla megastructures (hidden by default on the wiki page)](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=dyson_sphere_restored](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=dyson_sphere_restored)

Note: the game's localisation gives this entry the name `%N/C%` (a placeholder or text filled in by the game at runtime), which the interactive wiki shows as is; this page uses the ID as its title.

## Stats

- **Origin:** Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)
- **Build Time:** 7200 days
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
  - +20000 Alloys
- **Produces:**
  - +4000 Energy Credits

## Potential (when it appears as an option)

- *Never*

## On Build Complete (what happens when finished)

- **Every System Planet:**
  - **Where:**
    - Planet class is **Class A (Geoactive)** OR Planet class is **Class N (Hot Reducing)**
  - Change Pc: Class D (Dwarf Planet)
- **Every System Planet:**
  - **Where:**
    - Planet class is **Class D (Geomorteus)**
  - Change Pc: Class C (Geoinactive)
- **Every System Planet:**
  - **Where:**
    - Has active modifier **Terraforming Candidate**
  - Remove modifier **"Terraforming Candidate"**
- **Every System Ambient Object:**
  - **Where:**
    - Is Ambient Object Type: Large Debris Object OR Is Ambient Object Type: Medium Debris 01 Object OR Is Ambient Object Type: Medium Debris 02 Object OR Is Ambient Object Type: Small Debris Object
  - Destroy Ambient Object: This
- **The source:**
  - Set country flag *"has_built_or_repaired_megastructure"*

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `has_built_or_repaired_megastructure`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
