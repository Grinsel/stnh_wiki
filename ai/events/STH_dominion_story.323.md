# STH_dominion_story.323

- **Type:** Event
- **ID:** `STH_dominion_story.323`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.323](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.323)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Cardassia
  - Remember this globally as target *"cardassia_prime"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"cardassian_union"* is set
    - Is AI-controlled
- **Then do:**
  - **For every system:**
    - **Where:**
      - Is Capital System: **no**
      - **All of:**
        - Is owned by Target "cardassian union"
        - **Any Neighbor System:**
          - Is owned by Target "united federation of planets"
    - **Starbase:**
      - Transfer ownership to: Target "the dominion"
    - Set star flag *"former_cardassian_union_system"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "cardassian union"
      - Is Capital System: **no**
    - **Starbase:**
      - Transfer ownership to: Target "the dominion"
      - Remember this globally as target *"dominion_war_home_base"*
    - *Log: "\[THIS.GetName\] now owned by the Dominion"*
    - Remember this as target *"dominion_war_spawn_01"*
    - Dominion Ai Invasion Fleet 04: **yes**
    - Dominion Ai Invasion Fleet 05: **yes**
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "cardassian union"
      - Is Capital System: **no**
    - Remember this as target *"dominion_war_spawn_02"*
    - **Starbase:**
      - Transfer ownership to: Target "the dominion"
    - *Log: "\[THIS.GetName\] now owned by the Dominion"*
    - Dominion Ai Invasion Fleet 02: **yes**
    - Dominion Ai Invasion Fleet 03: **yes**
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "cardassian union"
      - Is Capital System: **no**
      - **Any System Planet:**
        - Is a colony
    - Create Dominion Invasion War Country: **yes**
    - Remember this as target *"dominion_war_spawn_03"*
    - Set star flag *"former_cardassian_union_system"*
    - **Starbase:**
      - Transfer ownership to: Target "dominion war country"
    - *Log: "\[THIS.GetName\] now owned by the Dominion 2"*
    - Dominion Ai Invasion Fleet 06: **yes**
    - Dominion Ai Invasion Fleet 07: **yes**
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "cardassian union"
      - Is Capital System: **no**
      - **Any System Planet:**
        - Is a colony
    - Remember this as target *"dominion_war_spawn_04"*
    - **Starbase:**
      - Transfer ownership to: Target "dominion war country"
    - *Log: "\[THIS.GetName\] now owned by the Dominion 2"*
    - Dominion Ai Invasion Fleet 08: **yes**
    - **If the following is true:**
      - Global flag *"dominion_war_free_passage"* is set OR Global flag *"dominion_war_stall"* is set
    - **Then do:**
      - Dominion Ai Invasion Fleet 09: **yes**
      - Dominion Ai Invasion Fleet 10: **yes**
    - **If the following is true:**
      - Global flag *"dominion_war_free_passage"* is set
    - **Then do:**
      - Dominion Ai Invasion Fleet 10: **yes**
      - Dominion Ai Invasion Fleet 11: **yes**
      - Dominion Ai Invasion Fleet 12: **yes**
    - **Random System Planet Colony:**
      - **Where:**
        - Is a colony
      - Transfer ownership to: Target "dominion war country"
      - **Create Pop Group:**
        - Species: Event Target:VortaSpecies
      - **Create Pop Group:**
        - Species: Event Target:VortaSpecies
      - **Create Pop Group:**
        - Species: Event Target:VortaSpecies
      - **Create Pop Group:**
        - Species: Event Target:JemHadarSpecies
      - **Create Pop Group:**
        - Species: Event Target:JemHadarSpecies
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "cardassian union"
      - Is Capital System: **no**
      - **Any System Planet:**
        - Is not a colony
    - Remember this as target *"dominion_war_spawn_05"*
    - Set star flag *"former_cardassian_union_system"*
    - **Starbase:**
      - Transfer ownership to: Target "dominion war country"
    - *Log: "\[THIS.GetName\] now owned by the Dominion"*
    - Dominion Ai Invasion Fleet 13: **yes**
    - Dominion Ai Invasion Fleet 14: **yes**
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "cardassian union"
      - Is Capital System: **no**
      - **Any System Planet:**
        - Is not a colony
    - Remember this as target *"dominion_war_spawn_06"*
    - Set star flag *"former_cardassian_union_system"*
    - **Starbase:**
      - Transfer ownership to: Target "dominion war country"
    - *Log: "\[THIS.GetName\] now owned by the Dominion"*
    - Dominion Ai Invasion Fleet 15: **yes**
    - Dominion Ai Invasion Fleet 16: **yes**
  - **Set Closed Borders:**
    - Who: Event Target:The Dominion
    - Status: **no**
    - +10000 Forced
- **Pick a random country:**
  - **Where:**
    - Country flag *"dominion_war_country"* is set
  - **Target "united federation of planets":**
    - Remember this as target *"fleetPowerSource"*
  - Remember this as target *"fleetPowerTarget"*
  - Grab Fleet Power To Variable: **yes**
  - Scale Fleet Power To Variable: **yes**
  - **Multiply Variable:**
    - Which: TempFleetValue
    - `value = 2`
  - Trigger event [STH_utility_events.100](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md) after 3 days

## Triggered By (2)

Events that fire this event:

- [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`) - via option 1 "Proceed with the invasion."
- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`) - via option 1 "Time for war."

## Triggers (1)

Events this event fires:

- [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md) <- **this event**

## Flags set by this event

`former_cardassian_union_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
