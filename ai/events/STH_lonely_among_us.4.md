# Additional scan complete

- **Type:** Event
- **ID:** `STH_lonely_among_us.4`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.4](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** Additional scan complete (text key `STH_lonely_among_us.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lonelyAmong3` ([image](https://www.stnewhorizons.org/pictures/lonely_among3.webp))
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Description

Additional scan of the energy cloud reveals only very little extra information about the patterns of the energy currents inside the cloud and while the scan is ongoing several additional energy dischargers are reported all over the ship's systems even appearing at the bridge. However this time luckily no one is dead or severely injured.

Despite these clear signs of danger \[Root.GetLeaderName\] still seems oddly fascinated with the phenomenon ordering the ship to move even closer to it so nothing is missed.

## Options (1)

1. We should already have plenty of data on this phenomenon.

## Option 1 of 1: We should already have plenty of data on this phenomenon.

Button text key: `STH_lonely_among_us.4.a`

### Effects

- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
- Trigger event [STH_lonely_among_us.7](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) after 2 days

### Triggers events

- [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) (`STH_lonely_among_us.7`)

## Triggered By (1)

Events that fire this event:

- [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`) - via option 1 "Continue the scans."

## Triggers (1)

Events this event fires:

- [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) (`STH_lonely_among_us.7`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`)
- depth 1: [Additional scan complete](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.4.md) (`STH_lonely_among_us.4`) <- **this event**
- depth 1: [Belay that order!](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.5.md) (`STH_lonely_among_us.5`)
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) (`STH_lonely_among_us.7`)
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) (`STH_lonely_among_us.6`)
- depth 3: [Transport blocked](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md) (`STH_lonely_among_us.11`)
- depth 3: [Energy cloud leaves](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md) (`STH_lonely_among_us.8`)
- depth 4: [`STH_lonely_among_us.10`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.10.md)
- depth 4: [`STH_lonely_among_us.9`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.9.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
