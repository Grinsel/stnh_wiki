# Energy cloud leaves

- **Type:** Event
- **ID:** `STH_lonely_among_us.8`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.8](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.8)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** Energy cloud leaves (text key `STH_lonely_among_us.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theAndroid1` ([image](https://www.stnewhorizons.org/pictures/theAndroid1.webp))
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Description

After \[Root.GetLeaderName\] has transported to the energy cloud the cloud changes its heading, accelerates to warp speed, and exits the system. Leaving the \[Root.GetName\]'s crew wondering if \[Root.GetLeaderName\] will never be heard from again.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Lonely Among Us Nebula
  - Destroy Ambient Object: THIS

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_lonely_among_us.8.a`

### Effects

- **Randomly choose one of:**
  - **50:**
    - **Modifier:**
      - `factor = 1.5`
      - **The leader:**
        - Is Hero: OR Has trait **Resilient**
    - Trigger event [STH_lonely_among_us.9](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.9.md)
  - **50:**
    - Trigger event [STH_lonely_among_us.10](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.10.md)

### Triggers events

- [`STH_lonely_among_us.9`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.9.md)
- [`STH_lonely_among_us.10`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.10.md)

## Triggered By (2)

Events that fire this event:

- [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) (`STH_lonely_among_us.6`) - via option 2 "Allow \[Root.GetLeaderName\] to transfer to the cloud."
- [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) (`STH_lonely_among_us.7`) - via option 2 "Allow \[Root.GetLeaderName\] to transfer to the cloud."

## Triggers (2)

Events this event fires:

- [`STH_lonely_among_us.9`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.9.md) - from option 1
- [`STH_lonely_among_us.10`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.10.md) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [First results of the nebula scan are in](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.3.md) (`STH_lonely_among_us.3`)
- depth 1: [Additional scan complete](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.4.md) (`STH_lonely_among_us.4`)
- depth 1: [Belay that order!](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.5.md) (`STH_lonely_among_us.5`)
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.7.md) (`STH_lonely_among_us.7`)
- depth 2: [Beam me to the cloud](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.6.md) (`STH_lonely_among_us.6`)
- depth 3: [Transport blocked](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.11.md) (`STH_lonely_among_us.11`)
- depth 3: [Energy cloud leaves](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.8.md) (`STH_lonely_among_us.8`) <- **this event**
- depth 4: [`STH_lonely_among_us.10`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.10.md)
- depth 4: [`STH_lonely_among_us.9`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.9.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
