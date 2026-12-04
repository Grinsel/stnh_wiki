# Bio-Packet Activated

- **Type:** Event
- **ID:** `STH_undine_story.35`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.35](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.35)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Bio-Packet Activated (text key `STH_undine_story.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undine_bio` ([image](https://www.stnewhorizons.org/pictures/undine_bio.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The bio-packet has been activated and introduced to the biomatter pools on the homeworld. We shall see what is spawned from the rapidly growing and developing cocoon.

## Trigger Conditions

The event can only fire if:

- Has Relic: Undine Bio-Data Packet
- Country flag *"undine_vanguard"* is set

## Options (1)

1. Stimulate Bio-Pod.

## Option 1 of 1: Stimulate Bio-Pod.

Button text key: `STH_undine_story.35.a`

### Effects

- **Randomly choose one of:**
  - **10:**
    - **Add Stored Research:**
      - Type: Physics
      - `amount = 5000`
  - **10:**
    - **Add Stored Research:**
      - Type: Engineering
      - `amount = 5000`
  - **10:**
    - **Add Stored Research:**
      - Type: Society
      - `amount = 5000`
  - **10:**
    - Gain Unity +5000
  - **30:**
    - **Modifier:**
      - `add = -27`
      - Country flag *"undine_relic_1"* is set
    - Trigger event [STH_undine_story.36](https://www.stnewhorizons.org/ai/events/STH_undine_story.36.md) after 1 days
  - **30:**
    - **Modifier:**
      - `add = -27`
      - Country flag *"undine_relic_2"* is set
    - Trigger event [STH_undine_story.37](https://www.stnewhorizons.org/ai/events/STH_undine_story.37.md) after 1 days
  - **10:**
    - **Modifier:**
      - `add = 20`
      - Country flag *"undine_relic_1"* is set
    - **Modifier:**
      - `add = 20`
      - Country flag *"undine_relic_2"* is set

### Triggers events

- [A new Behemoth Spawned](https://www.stnewhorizons.org/ai/events/STH_undine_story.36.md) (`STH_undine_story.36`)
- [A new Infester Spawned](https://www.stnewhorizons.org/ai/events/STH_undine_story.37.md) (`STH_undine_story.37`)

## Triggers (2)

Events this event fires:

- [A new Behemoth Spawned](https://www.stnewhorizons.org/ai/events/STH_undine_story.36.md) (`STH_undine_story.36`) - from option 1
- [A new Infester Spawned](https://www.stnewhorizons.org/ai/events/STH_undine_story.37.md) (`STH_undine_story.37`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Bio-Packet Activated](https://www.stnewhorizons.org/ai/events/STH_undine_story.35.md) (`STH_undine_story.35`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Bio-Packet Activated](https://www.stnewhorizons.org/ai/events/STH_undine_story.35.md) (`STH_undine_story.35`) <- **this event**
- depth 1: [A new Behemoth Spawned](https://www.stnewhorizons.org/ai/events/STH_undine_story.36.md) (`STH_undine_story.36`)
- depth 1: [A new Infester Spawned](https://www.stnewhorizons.org/ai/events/STH_undine_story.37.md) (`STH_undine_story.37`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
