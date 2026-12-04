# Deceptive Giant

- **Type:** Event
- **ID:** `anomaly.240`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.240](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.240)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Deceptive Giant (text key `anomaly.240.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_warm_barren` ([image](https://www.stnewhorizons.org/pictures/warm_barren_planet.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

What we had assumed was an abnormally small gas giant is, in fact, not.

Beneath a deceptive cover of thick dust swirling in the upper atmosphere lies a regular planet. A barren planet, but a planet nonetheless.

This has proven quite embarrassing to the astronomical community on \[Root.Owner.Capital.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Planet Modifiers: **yes**
  - Change Pc: Class D (Geomorteus)
  - Reset Planet: **yes**
  - +25 Change Planet Size

## Options (1)

1. Remarkable.

## Option 1 of 1: Remarkable.

Button text key: `REMARKABLE`

**Tooltip:** *\[From.GetName\]: Revealed to be a Barren planet.* (key `anomaly.240.a.tooltip`)

### Effects

- **The leader:**
  - +200 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
