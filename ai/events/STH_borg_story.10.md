# STH_borg_story.10

- **Type:** Event
- **ID:** `STH_borg_story.10`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set
- **FROM:**
  - Country flag *"borg_cooperative"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - Remember this as target *"theborg_winners"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"borg_cooperative"* is set
  - **Every Owned Megastructure:**
    - **Where:**
      - Is Megastructure Type: Unicomplex
    - Transfer ownership to: Target "theborg winners"
  - **For every owned planet:**
    - **Where:**
      - Planet class is **Unicomplex Section**
    - Transfer ownership to: Target "theborg winners"

## Triggered By (1)

Events that fire this event:

- [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_borg_story.10`](https://www.stnewhorizons.org/ai/events/STH_borg_story.10.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
