# Transporting

- **Type:** Event
- **ID:** `STH_the_royale.18`
- **Listed in:** [Events > STH_the_royale](https://www.stnewhorizons.org/ai/events/groups/sth-the-royale.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.18](https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.18)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_the_royale` (faction: generic, category: anomaly, 19 events)
- **Title:** Transporting (text key `STH_the_royale.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_mirrorMirror6` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror6.webp))
- **Source file:** `STH_anomaly_the_royale.txt`

## Description

With the interference that initially blocked even communications still present, the transport signal fluctuates violently. At times looking like the crew of \[Root.GetName\] is just about to loose the signal the experience and skill of the transport operator finally saves the day as the away team materializes on board of the ship.

## Options (1)

1. That was a close call.

## Option 1 of 1: That was a close call.

Button text key: `STH_the_royale.18.a`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **The owner:**
  - Small Fixed Engineering Reward: **yes**
  - **Very Small Scaling Research Reward:**
    - Research Type: Society Research
  - **The leader:**
    - +50 Add Experience

## Triggered By (1)

Events that fire this event:

- [Contact with the ship re-established](https://www.stnewhorizons.org/ai/events/STH_the_royale.14.md) (`STH_the_royale.14`) - via option 2 "Try to beam out from the structure."

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md)
- depth 1: [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.11.md) (`STH_the_royale.11`)
- depth 2: [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.12.md) (`STH_the_royale.12`)
- depth 3: [Stuck inside](https://www.stnewhorizons.org/ai/events/STH_the_royale.13.md) (`STH_the_royale.13`)
- depth 4: [Contact with the ship re-established](https://www.stnewhorizons.org/ai/events/STH_the_royale.14.md) (`STH_the_royale.14`)
- depth 5: [Transporting](https://www.stnewhorizons.org/ai/events/STH_the_royale.18.md) (`STH_the_royale.18`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
