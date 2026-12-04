# Waystation

- **Type:** Megastructure
- **ID:** `waystation_megastructure`
- **Listed in:** [Megastructures > Vanilla megastructures (hidden by default on the wiki page)](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=waystation_megastructure](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=waystation_megastructure)

## Description

Waystations collect celestial resources and form interstellar trade routes.

## Stats

- **Origin:** Vanilla Stellaris definition (hidden on the wiki page unless "Show unused" is on)
- **Build Time:** 180 days
- **Construction entity:** `starbase_starport_section_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `30_nomad_waystation.txt`

## Prerequisites (1)

Technologies required:

- Waystations (`tech_waystation_1`)

## Resources (cost, upkeep, production)

- Category: Waystations
- **Cost:**
  - +100 Influence

## Potential (when it appears as an option)

- *Never*

## Possible (conditions to build)

- *Never*

## On Build Complete (what happens when finished)

- **The previous scope:**
  - Set Graphical Culture: From
  - **The fleet:**
    - **Rename:**
      - Key: \[root.GetName\] Waystation
      - Variable String: \[Root.GetName\]
    - **Every Owned Ship:**
      - **Rename:**
        - Key: \[root.GetName\] Waystation
        - Variable String: \[Root.GetName\]
    - **If the following is true:**
      - Has Cloaking Strength: more than 0
    - **Then do:**
      - Set Cloaking Active: **yes**
  - **If the following is true:**
    - Is Voth Great Journey Waystation: **yes**
  - **Then do:**
    - Voth Great Journey On Waystation Built Effect: **yes**
- **The source's source:**
  - Remove Megastructure: This
- **Fire On Action:**
  - On Action: On Waystation Built
  - **Scopes:**
    - From: From
    - Fromfrom: Prev
- **The source:**
  - **If the following is true:**
    - Is a subject/vassal
    - **Any Agreement:**
      - **Has Term Value:**
        - Term: Expansion
        - Value: Expansion Regulated
  - **Then do:**
    - **The overlord:**
      - Gain Influence +50
  - **If the following is true:**
    - **Not:** Country flag *"waystation_built"* is set
  - **Then do:**
    - Set country flag *"waystation_built"*

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `hirogen_01`
- `iconian_01`
- `qomar_01`
- `suliban_01`
- `undine_01`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `waystation_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
