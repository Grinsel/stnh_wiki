# STH_MirrorUniverse_event.552

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.552`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.552](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.552)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_MirrorUniverse_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_cardassian_alliance"* is set
  - **Add Casus Belli:**
    - Type: Cb Total Conquest
    - Who: Event Target:Terran Empire
    - `days = 10000`
  - **Every Owned Pop Group:**
    - **Where:**
      - Is the same species as Target "klingonSpecies" OR Is the same species as Target "cardassianSpecies"
    - **Modify Species:**
      - Species: This
      - **Effect:**
        - **Set Citizenship Type:**
          - Empire: Event Target:Klingon Cardassian Alliance
          - Type: Full Citizenship
          - Cooldown: **no**
        - **Set Living Standard:**
          - Empire: Event Target:Klingon Cardassian Alliance
          - Type: Decent Living Standards
          - Cooldown: **no**
  - **Every Owned Pop Group:**
    - **Where:**
      - **None of these:**
        - Is the same species as Target "klingonSpecies"
        - Is the same species as Target "cardassianSpecies"
    - **Modify Species:**
      - Species: This
      - **Effect:**
        - **Set Citizenship Type:**
          - Empire: Event Target:Klingon Cardassian Alliance
          - Type: Slaves
          - Cooldown: **no**
        - **Set Living Standard:**
          - Empire: Event Target:Klingon Cardassian Alliance
          - Type: Basic Subsistence
          - Cooldown: **no**
        - **Set Slavery Type:**
          - Empire: Event Target:Klingon Cardassian Alliance
          - Type: Chattel Slavery
          - Cooldown: **no**
  - **Declare War:**
    - **Target:** event_target:terran_empire
    - Name: Alliance-Terran War
    - Attacker War Goal: Wg Total Conquest
  - Rename to **"Klingon-Cardassian Alliance"**
  - **Change Country Flag:**
    - **Icon:**
      - Category: Trek
      - File: Mirror2.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Stripes.Dds
    - **Colors:**
      - customcolor1601
      - customcolor557
      - null
      - null
- *Log: "mirror_klingon_cardassian_alliance_formation_2"*

## Triggered By (1)

Events that fire this event:

- [`STH_MirrorUniverse_event.551`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.551.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`)
- depth 1: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.504.md) (`STH_MirrorUniverse_event.504`)
- depth 2: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.505.md) (`STH_MirrorUniverse_event.505`)
- depth 3: [`STH_MirrorUniverse_event.550`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.550.md)
- depth 4: [`STH_MirrorUniverse_event.551`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.551.md)
- depth 5: [`STH_MirrorUniverse_event.552`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.552.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
