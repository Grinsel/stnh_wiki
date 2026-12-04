# STH_MirrorUniverse_event.3

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.3`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.3](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_MirrorUniverse_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Tng Era Mirror Scenario: **no**
- Country flag *"terran_empire"* is set
- **Not:** Target "coalition of hope" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **None of the following:**
      - **The star system:**
        - Is the same as The root scope -> The capital planet -> The star system
    - **The star system:**
      - Star flag *"vulcan_homeworld"* is set OR Star flag *"andorian_homeworld"* is set OR Star flag *"tellarian_homeworld"* is set OR Star flag *"denobulan_homeworld"* is set OR Star flag *"pjem_system"* is set
  - Remember this as target *"rebelPlanet1"*
- **Pick a random system:**
  - **Where:**
    - **Not:** Is the same as Target "rebelPlanet1.solar system"
    - **Any Neighbor System:**
      - Is the same as Target "rebelPlanet1.solar system"
    - Star flag *"vulcan_homeworld"* is set OR Star flag *"andorian_homeworld"* is set OR Star flag *"tellarian_homeworld"* is set OR Star flag *"denobulan_homeworld"* is set OR Star flag *"pjem_system"* is set
  - **Random System Planet:**
    - **Where:**
      - Is owned by Target "terran empire"
    - Remember this as target *"rebelPlanet2"*
- **If the following is true:**
  - **Not:** Target "rebelPlanet2" exists
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **None of these:**
        - **The star system:**
          - Is the same as The root scope -> The capital planet -> The star system
        - **The star system:**
          - Is the same as Target "rebelPlanet1.solar system"
    - Remember this as target *"rebelPlanet2"*
- Trigger event [STH_MirrorUniverse_event.4](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.4.md)

## Triggers (1)

Events this event fires:

- [Rebellion!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.4.md) (`STH_MirrorUniverse_event.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_MirrorUniverse_event.3`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.3.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_event.3`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.3.md) <- **this event**
- depth 1: [Rebellion!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.4.md) (`STH_MirrorUniverse_event.4`)
- depth 2: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.60.md) (`STH_MirrorUniverse_event.60`)
- depth 2: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.100.md) (`STH_terran_story.100`)
- depth 3: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.101.md) (`STH_terran_story.101`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
