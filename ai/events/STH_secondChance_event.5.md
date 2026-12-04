# Second Chance

- **Type:** Event
- **ID:** `STH_secondChance_event.5`
- **Listed in:** [Events > STH_secondChance_event](https://www.stnewhorizons.org/ai/events/groups/sth-secondchance-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_secondChance_event` (faction: generic, category: anomaly, 9 events)
- **Title:** Second Chance (text key `STH_secondChance_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_secondChances3` ([image](https://www.stnewhorizons.org/pictures/secondChances3.webp))
- **Source file:** `STH_anomaly_secondChance.txt`

## Description

\[transporterClone.GetName\]'s duplicate has a plan to fix the damage but it involves delving into a structurally unstable section of the research base to link a power conduit back to the computer mainframe.

They are sure that it is safe as \[transporterClone.GetSheHe\] has been down there many times, but the ship's engineer has completed scans that show the structure is dangerous and could collapse at any minute.

## Options (2)

1. We cannot risk \[transporterClone.GetName\]'s duplicate's life.
2. Make it so.

## Option 1 of 2: We cannot risk \[transporterClone.GetName\]'s duplicate's life.

Button text key: `STH_secondChance_event.5.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_secondChance_event.6](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.6.md) after 1 days

### Triggers events

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.6.md) (`STH_secondChance_event.6`)

## Option 2 of 2: Make it so.

Button text key: `STH_secondChance_event.5.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_secondChance_event.7](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) after 2 days
    - **50:**
      - Trigger event [STH_secondChance_event.8](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.8.md) after 2 days

### Triggers events

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) (`STH_secondChance_event.7`)
- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.8.md) (`STH_secondChance_event.8`)

## Triggered By (1)

Events that fire this event:

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.4.md) (`STH_secondChance_event.4`) - via option 2 "Ask \[transporterClone.GetName\]'s duplicate to help fix the station."

## Triggers (3)

Events this event fires:

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.6.md) (`STH_secondChance_event.6`) - from option 1
- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) (`STH_secondChance_event.7`) - from option 2
- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.8.md) (`STH_secondChance_event.8`) - from option 2

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) (`STH_secondChance_event.2`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.3.md) (`STH_secondChance_event.3`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.4.md) (`STH_secondChance_event.4`)
- depth 2: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.5.md) (`STH_secondChance_event.5`) <- **this event**
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.6.md) (`STH_secondChance_event.6`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) (`STH_secondChance_event.7`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.8.md) (`STH_secondChance_event.8`)
- depth 4: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.9.md) (`STH_secondChance_event.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
