# Gravity Crush

- **Type:** Event
- **ID:** `anomaly.130`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.130](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.130)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Gravity Crush (text key `anomaly.130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_wormhole` ([image](https://www.stnewhorizons.org/pictures/wormhole.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The \[Root.GetName\]'s survey of the asteroid is temporarily halted as a probe is caught by an errant gravitational anomaly.

The probe manages to transmit some data before it is brutally crushed by the extreme forces - forces that completely dissipate soon after.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Planet class is **Class D (Asteroid)**

## Options (1)

1. At least no one got hurt.

## Option 1 of 1: At least no one got hurt.

Button text key: `anomaly.130.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
- **The leader:**
  - +100 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
