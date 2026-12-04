# First results of the nebula scan are in

- **Type:** Event
- **ID:** `STH_lonely_among_us.3`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.3](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** First results of the nebula scan are in (text key `STH_lonely_among_us.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lonelyAmong3` ([image](https://www.stnewhorizons.org/pictures/lonely_among3.webp))
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Description

After scanning what originally appeared to be a white nebula-like phenomenon in \[lonely_among_us.Solar_System.GetName\] system it is discovered that the unknown object actually contains considerable energy in ever-changing patterns. It is also capable of traveling at warp-like speeds, which would explain its sudden appearance in this star system.

During the scanning process it is reported that one member of the \[Root.GetName\]'s crew has been killed as a sudden energy spike from a console hit them.

With the possible dangers of continuing the scans further seeming real the question now becomes whether we should still continue or would it be better to just leave and not risk any more incidents?

## Options (2)

1. Continue the scans.
2. Leave the area.

## Option 1 of 2: Continue the scans.

Button text key: `STH_lonely_among_us.3.a`

### Effects

- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
- Trigger event [STH_lonely_among_us.4](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.4.md) after 5 days

### Triggers events

- [Additional scan complete](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.4.md) (`STH_lonely_among_us.4`)

## Option 2 of 2: Leave the area.

Button text key: `STH_lonely_among_us.3.b`

### Effects

- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
- Trigger event [STH_lonely_among_us.5](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.5.md) after 5 days

### Triggers events

- [Belay that order!](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.5.md) (`STH_lonely_among_us.5`)

## Triggers (2)

Events this event fires:

- [Additional scan complete](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.4.md) (`STH_lonely_among_us.4`) - from option 1
- [Belay that order!](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.5.md) (`STH_lonely_among_us.5`) - from option 2

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`) <- **this event**
- depth 1: [Additional scan complete](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.4.md) (`STH_lonely_among_us.4`)
- depth 1: [Belay that order!](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.5.md) (`STH_lonely_among_us.5`)
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) (`STH_lonely_among_us.7`)
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) (`STH_lonely_among_us.6`)
- depth 3: [Transport blocked](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md) (`STH_lonely_among_us.11`)
- depth 3: [Energy cloud leaves](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md) (`STH_lonely_among_us.8`)
- depth 4: [`STH_lonely_among_us.10`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.10.md)
- depth 4: [`STH_lonely_among_us.9`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.9.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
