# STH_tng.27

- **Type:** Event
- **ID:** `STH_tng.27`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.27](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Official
  - Species: Event Target:EfrosianSpecies
  - Name: Ra-Ghoratreii
  - Gender: Male
  - +45 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Iron Fist
    - Trait: Environmental Engineer
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"Ra-ghoratreii"*
    - Remember this as target *"ra_ghoratreii"*
- Set country flag *"ra_ghoratreii_spawned"*
- Assign leader: Target "ra ghoratreii"
- **For every country:**
  - **Where:**
    - Country flag *"ufp_member_pending"* is set
  - Set Country Type: Ufp Member World
  - **Set Subject Of:**
    - Who: Event Target:United Federation Of Planets
    - Preset: United Federation of Planets Member World
  - **Change Country Flag:**
    - **Icon:**
      - Category: Trek
      - File: Federation4.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - blue
      - customcolor579
      - null
      - null
  - Apply opinion modifier *"opinion_federation_membership"* towards Target "united federation of planets"
  - **Change government:**
    - Authority: Federation Sector
  - **Target "united federation of planets":**
    - Apply opinion modifier *"opinion_federation_members"* towards Target "fed member temp"
    - **Every Agreement:**
      - **Where:**
        - Agreement Preset: United Federation of Planets Member World
      - **Set Agreement Preset:**
        - Preset: United Federation of Planets Member World
        - Apply Terms: **yes**

## Triggered By (1)

Events that fire this event:

- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - via option 3 "Create recommended Minors and Warp-Capables.", option 4 "Create all Minors and Warp-Capables."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.27`](https://www.stnewhorizons.org/ai/events/STH_tng.27.md) <- **this event**

## Flags set by this event

`Ra-ghoratreii`, `ra_ghoratreii_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
