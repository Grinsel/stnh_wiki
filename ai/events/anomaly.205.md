# Completely Leveled

- **Type:** Event
- **ID:** `anomaly.205`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.205](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.205)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Completely Leveled (text key `anomaly.205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

A thorough geological survey of \[From.From.GetName\] by the \[Root.GetName\] reveals nothing of interest.

In fact, it is extraordinarily uninteresting - its only defining feature is its lack of defining features. There are depressions and elevations, yes, but on the whole the surface of \[From.From.GetName\] can be regarded as unnaturally flat. Likewise, the native flora and fauna are strikingly docile and unworthy of attention.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Every Deposit:**
    - **Where:**
      - Is Blocker: **yes**
    - Clear Blocker: **yes**

## Options (1)

1. That's... good?

## Option 1 of 1: That's... good?

Button text key: `anomaly.205.a`

**Tooltip:** *All Tile Blockers have been cleared from \[From.From.GetName\].* (key `anomaly.205.a.tooltip`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
