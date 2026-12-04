# STH_militaryship.2

- **Type:** Event
- **ID:** `STH_militaryship.2`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.2](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_military_ship_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - **Set Timed Leader Flag:**
      - Flag: Sth Crime Figher
      - `days = 100`
    - Remember this globally as target *"sth_crime_figher_leader"*
- **Randomly choose one of:**
  - **30:**
    - **The owner:**
      - Trigger event [STH_militaryship.3](https://www.stnewhorizons.org/ai/events/STH_militaryship.3.md) after 2 days
  - **10:**
    - **The owner:**
      - Trigger event [STH_militaryship.4](https://www.stnewhorizons.org/ai/events/STH_militaryship.4.md) after 2 days
  - **5:**
    - **The owner:**
      - Trigger event [STH_militaryship.5](https://www.stnewhorizons.org/ai/events/STH_militaryship.5.md) after 2 days

## Triggers (3)

Events this event fires:

- [Criminal faction defeated](https://www.stnewhorizons.org/ai/events/STH_militaryship.3.md) (`STH_militaryship.3`) - from the event's own effects (not a specific option)
- [Criminal faction dealt a blow](https://www.stnewhorizons.org/ai/events/STH_militaryship.4.md) (`STH_militaryship.4`) - from the event's own effects (not a specific option)
- [Unable to defeat criminals](https://www.stnewhorizons.org/ai/events/STH_militaryship.5.md) (`STH_militaryship.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_militaryship.2`](https://www.stnewhorizons.org/ai/events/STH_militaryship.2.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_militaryship.2`](https://www.stnewhorizons.org/ai/events/STH_militaryship.2.md) <- **this event**
- depth 1: [Criminal faction defeated](https://www.stnewhorizons.org/ai/events/STH_militaryship.3.md) (`STH_militaryship.3`)
- depth 1: [Criminal faction dealt a blow](https://www.stnewhorizons.org/ai/events/STH_militaryship.4.md) (`STH_militaryship.4`)
- depth 1: [Unable to defeat criminals](https://www.stnewhorizons.org/ai/events/STH_militaryship.5.md) (`STH_militaryship.5`)
- depth 2: [`STH_militaryship.6`](https://www.stnewhorizons.org/ai/events/STH_militaryship.6.md)

## Flags set by this event

`sth_crime_figher`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
