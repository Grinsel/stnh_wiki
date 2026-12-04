# Rock Migraine

- **Type:** Event
- **ID:** `anomaly.80`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.80](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.80)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Rock Migraine (text key `anomaly.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The core of \[From.From.GetName\], once coaxed from beneath the crust of the asteroid, does not respond well to the vacuum of space. The \[Root.GetName\]'s instruments read a sudden energy spike moments before the rocky lump gently, but decisively, fractures.

Large chunks of the conductive mineral are salvaged, but whatever spectral charge animated them is now gone.

## Options (1)

1. The crystals are still valuable in their own right.

## Option 1 of 1: The crystals are still valuable in their own right.

Button text key: `anomaly.80.a`

### Effects

- **The leader:**
  - Gain trait: **Carefree**
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 12`
    - `min = 150`
    - `max = 2000`

## Triggered By (1)

Events that fire this event:

- [Rock Brain](https://www.stnewhorizons.org/ai/events/anomaly.75.md) (`anomaly.75`) - via option 1 "Make it so."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Rock Brain](https://www.stnewhorizons.org/ai/events/anomaly.75.md) (`anomaly.75`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rock Brain](https://www.stnewhorizons.org/ai/events/anomaly.75.md) (`anomaly.75`)
- depth 1: [Rock Migraine](https://www.stnewhorizons.org/ai/events/anomaly.80.md) (`anomaly.80`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
