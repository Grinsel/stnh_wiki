# STH_united_earth_story.96

- **Type:** Event
- **ID:** `STH_united_earth_story.96`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.96](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.96)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_united_earth_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"north_star_confederation"* is set
  - Remember this as target *"north_star_confederation"*
- **If the following is true:**
  - Global flag *"northStarDoNothing"* is set
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: North Star
    - **Random Owned Species:**
      - **Where:**
        - Species flag *"skagaranSpecies"* is set
      - **Set Citizenship Type:**
        - Empire: Event Target:North Star Confederation
        - Type: Slaves

## Triggered By (1)

Events that fire this event:

- [`STH_united_earth_story.1002`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_united_earth_story.1000`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_united_earth_story.1000`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1000.md)
- depth 1: [`STH_united_earth_story.1002`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1002.md)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.88.md) (`STH_united_earth_story.88`)
- depth 2: [`STH_united_earth_story.96`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.96.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
