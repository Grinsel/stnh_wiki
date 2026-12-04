# Second Chance

- **Type:** Event
- **ID:** `STH_secondChance_event.6`
- **Listed in:** [Events > STH_secondChance_event](https://www.stnewhorizons.org/ai/events/groups/sth-secondchance-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.6](https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_secondChance_event` (faction: generic, category: anomaly, 9 events)
- **Title:** Second Chance (text key `STH_secondChance_event.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_secondChances3` ([image](https://www.stnewhorizons.org/pictures/secondChances3.webp))
- **Source file:** `STH_anomaly_secondChance.txt`

## Description

\[transporterClone.GetName\]'s duplicate has spoken with Captain \[Root.Fleet.Leader.GetName\], bypassing \[transporterClone.GetHerHis\] original and superior to get permission to carry out the dangerous plan against their judgement.

## Options (1)

1. If \[transporterClone.GetSheHe\] has to do this, \[transporterClone.GetSheHe\]'ll need help.

## Option 1 of 1: If \[transporterClone.GetSheHe\] has to do this, \[transporterClone.GetSheHe\]'ll need help.

Button text key: `STH_secondChance_event.6.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_secondChance_event.7](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) after 2 days
    - **70:**
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 4`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - +5 Has Total Skill
      - Trigger event [STH_secondChance_event.9](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.9.md) after 2 days

### Triggers events

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) (`STH_secondChance_event.7`)
- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.9.md) (`STH_secondChance_event.9`)

## Triggered By (1)

Events that fire this event:

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.5.md) (`STH_secondChance_event.5`) - via option 1 "We cannot risk \[transporterClone.GetName\]'s duplicate's life."

## Triggers (2)

Events this event fires:

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) (`STH_secondChance_event.7`) - from option 1
- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.9.md) (`STH_secondChance_event.9`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) (`STH_secondChance_event.2`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.3.md) (`STH_secondChance_event.3`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.4.md) (`STH_secondChance_event.4`)
- depth 2: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.5.md) (`STH_secondChance_event.5`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.6.md) (`STH_secondChance_event.6`) <- **this event**
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) (`STH_secondChance_event.7`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.8.md) (`STH_secondChance_event.8`)
- depth 4: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.9.md) (`STH_secondChance_event.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
