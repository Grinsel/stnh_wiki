# Eden Overrun

- **Type:** Event
- **ID:** `anomaly.245`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.245](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.245)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Eden Overrun (text key `anomaly.245.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_alien_nature` ([image](https://www.stnewhorizons.org/pictures/alien_nature.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

\[From.GetName\] is indeed teeming with life.

Dangerous life.

While ripe for colonization, the crew of the \[Root.GetName\] warn that we are likely to run into problems with the local wildlife.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Planet class is **Class M (Gaia)**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Add deposit: **Dangerous Wildlife**
  - Add deposit: **Dangerous Wildlife**
  - Add deposit: **Dangerous Wildlife**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The leader:**
  - +200 Add Experience
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 48`
    - `min = 1000`
    - `max = 1000000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
