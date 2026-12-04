# Ancient Capsule

- **Type:** Event
- **ID:** `STH_ancient_capsule.1`
- **Listed in:** [Events > STH_ancient_capsule](https://www.stnewhorizons.org/ai/events/groups/sth-ancient-capsule.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ancient_capsule&selectedEvent=STH_ancient_capsule.1](https://www.stnewhorizons.org/events.html?namespace=STH_ancient_capsule&selectedEvent=STH_ancient_capsule.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_ancient_capsule` (faction: generic, category: anomaly, 9 events)
- **Title:** Ancient Capsule (text key `STH_ancient_capsule.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_ancientCapsule1` ([image](https://www.stnewhorizons.org/pictures/ancientCapsule1.webp))
- **Source file:** `STH_anomaly_ancientCapsule.txt`

## Description

On further investigation the capsule's orbit is rapidly decaying drawing it closer and closer to \[From.GetName\].

If the \[Root.Fleet.GetName\] does not adjust the capsule's orbit with its \[Root.Owner.GetTractorBeam\], it will certainly be destroyed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **yes**

## Options (2)

1. Prepare the \[Root.Owner.GetTractorBeam\].
2. Leave the capsule to its fate.

## Option 1 of 2: Prepare the \[Root.Owner.GetTractorBeam\].

Button text key: `STH_ancient_capsule.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ancient_capsule.2](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.2.md)

### Triggers events

- [Investigate the Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.2.md) (`STH_ancient_capsule.2`)

## Option 2 of 2: Leave the capsule to its fate.

Button text key: `STH_ancient_capsule.1.b`

### Effects

- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **no**

## Triggers (1)

Events this event fires:

- [Investigate the Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.2.md) (`STH_ancient_capsule.2`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.1.md) (`STH_ancient_capsule.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.1.md) (`STH_ancient_capsule.1`) <- **this event**
- depth 1: [Investigate the Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.2.md) (`STH_ancient_capsule.2`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.10.md) (`STH_ancient_capsule.10`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.11.md) (`STH_ancient_capsule.11`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.12.md) (`STH_ancient_capsule.12`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.13.md) (`STH_ancient_capsule.13`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.21.md) (`STH_ancient_capsule.21`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
