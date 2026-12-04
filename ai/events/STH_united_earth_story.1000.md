# STH_united_earth_story.1000

- **Type:** Event
- **ID:** `STH_united_earth_story.1000`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.1000](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_united_earth_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Sth Lore Map: **yes**
  - **Any Galaxy Planet:**
    - Has Carrier Flag: North Star
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - Star flag *"north_star_system"* is set
    - Remove star flag *"event_sealed"*
    - Remove modifier **"Sealed System"**
  - Trigger event [STH_united_earth_story.1002](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1002.md) after 3 days
- **Otherwise:**
  - Set Spawn System Batch: Begin
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Xindus Azati
    - **Spawn System:**
      - Min Distance: at least 10
      - Max Distance: at most 15
      - Initializer: Northstar System Event Spawn
  - Set Spawn System Batch: End

## Triggers (1)

Events this event fires:

- [`STH_united_earth_story.1002`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1002.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_united_earth_story.1000`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_united_earth_story.1000`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1000.md) <- **this event**
- depth 1: [`STH_united_earth_story.1002`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1002.md)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.88.md) (`STH_united_earth_story.88`)
- depth 2: [`STH_united_earth_story.96`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.96.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
