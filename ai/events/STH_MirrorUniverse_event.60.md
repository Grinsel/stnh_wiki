# Formation of the Alliance

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.60`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.60](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_MirrorUniverse_event.60.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_MirrorUniverse_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:AndorianSpecies
  - Name:
  - Skill:
  - Randomize Traits: **yes**
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:AndorianSpecies
  - Name:
  - Skill:
  - Randomize Traits: **yes**
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:DenobulanSpecies
  - Name:
  - Skill:
  - Randomize Traits: **yes**
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:DenobulanSpecies
  - Name:
  - Skill:
  - Randomize Traits: **yes**
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
- **Create a new leader:**
  - Class: Official
  - Species: Event Target:DenobulanSpecies
  - Name:
  - Skill:
  - Randomize Traits: **yes**
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
- **Create a new leader:**
  - Class: Official
  - Species: Event Target:DenobulanSpecies
  - Name:
  - Skill:
  - Randomize Traits: **yes**
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
- **Create a new leader:**
  - Class: Official
  - Species: Event Target:TellariteSpecies
  - Name:
  - Skill:
  - Randomize Traits: **yes**
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
- **Create a new leader:**
  - Class: Official
  - Species: Event Target:TellariteSpecies
  - Name:
  - Skill:
  - Randomize Traits: **yes**
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**

## Triggered By (1)

Events that fire this event:

- [Rebellion!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.4.md) (`STH_MirrorUniverse_event.4`) - via option 2 "Become the \[coalition_of_hope.GetName\]."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_MirrorUniverse_event.3`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.3.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_event.3`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.3.md)
- depth 1: [Rebellion!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.4.md) (`STH_MirrorUniverse_event.4`)
- depth 2: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.60.md) (`STH_MirrorUniverse_event.60`) <- **this event**
- depth 2: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.100.md) (`STH_terran_story.100`)
- depth 3: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.101.md) (`STH_terran_story.101`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
