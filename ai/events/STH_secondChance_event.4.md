# Second Chance

- **Type:** Event
- **ID:** `STH_secondChance_event.4`
- **Listed in:** [Events > STH_secondChance_event](https://www.stnewhorizons.org/ai/events/groups/sth-secondchance-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_secondChance_event` (faction: generic, category: anomaly, 9 events)
- **Title:** Second Chance (text key `STH_secondChance_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_secondChances2` ([image](https://www.stnewhorizons.org/pictures/secondChances2.webp))
- **Source file:** `STH_anomaly_secondChance.txt`

## Description

The duplicate \[transporterClone.GetName\]'s genes are confirmed to be an exact match. In addition, the brain patterns read as almost the same, suggesting they both have nearly identical memories. These facts rule out the possibility of \[transporterClone.GetHerHim\] being a shapeshifter or a clone.

The ship's engineer theorises that when the transporter was interrupted by the disruption field eight years ago, the pattern beam must have reflected a perfect copy of \[transporterClone.GetName\] back to the research station.

The transporter duplicate had to retrofit the research station to survive for eight years \[transporterClone.GetHerHis\] own. Due to this, the station data banks are not easily accessible and require extensive repairs.

## Options (2)

1. Attempt to gather the research data without \[transporterClone.GetName\]'s duplicate.
2. Ask \[transporterClone.GetName\]'s duplicate to help fix the station.

## Option 1 of 2: Attempt to gather the research data without \[transporterClone.GetName\]'s duplicate.

Button text key: `STH_secondChance_event.4.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_secondChance_event.2](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) after 3 days

### Triggers events

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) (`STH_secondChance_event.2`)

## Option 2 of 2: Ask \[transporterClone.GetName\]'s duplicate to help fix the station.

Button text key: `STH_secondChance_event.4.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_secondChance_event.5](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.5.md) after 1 days

### Triggers events

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.5.md) (`STH_secondChance_event.5`)

## Triggered By (1)

Events that fire this event:

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`) - via option 3 "Beam \[transporterClone.GetHerHim\] up to sickbay so we can validate these claims."

## Triggers (2)

Events this event fires:

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) (`STH_secondChance_event.2`) - from option 1
- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.5.md) (`STH_secondChance_event.5`) - from option 2

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) (`STH_secondChance_event.2`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.3.md) (`STH_secondChance_event.3`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.4.md) (`STH_secondChance_event.4`) <- **this event**
- depth 2: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.5.md) (`STH_secondChance_event.5`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.6.md) (`STH_secondChance_event.6`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) (`STH_secondChance_event.7`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.8.md) (`STH_secondChance_event.8`)
- depth 4: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.9.md) (`STH_secondChance_event.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
