# Second Chance

- **Type:** Event
- **ID:** `STH_secondChance_event.9`
- **Listed in:** [Events > STH_secondChance_event](https://www.stnewhorizons.org/ai/events/groups/sth-secondchance-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.9](https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.9)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_secondChance_event` (faction: generic, category: anomaly, 9 events)
- **Title:** Second Chance (text key `STH_secondChance_event.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_secondChances3` ([image](https://www.stnewhorizons.org/pictures/secondChances3.webp))
- **Source file:** `STH_anomaly_secondChance.txt`

## Description

Thanks to the cooperation between \[transporterClone.GetName\] and \[transporterClone.GetHerHis\] duplicate, the pair were able to successfully repair the conduit after a close call with a dilapidated bridge.

They were able to retrieve the required scientific equipment and once safely aboard the \[Root.GetName\] confirm the integrity and value of data.

In light of \[transporterClone.GetHerHis\] exemplary performance, \[transporterClone.GetName\]'s duplicate was offered a position within the fleet reflecting \[transporterClone.GetHerHis\] talents.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - Remember this as target *"shipLeader"*
    - Unassign leader
  - Set Leader: TransporterClone
  - Assign leader: Target "shipLeader"

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_secondChance_event.9.a`

### Effects

- **The leader:**
  - +400 Add Experience
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

## Triggered By (1)

Events that fire this event:

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.6.md) (`STH_secondChance_event.6`) - via option 1 "If \[transporterClone.GetSheHe\] has to do this, \[transporterClone.GetSheHe\]'ll need help."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) (`STH_secondChance_event.2`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.3.md) (`STH_secondChance_event.3`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.4.md) (`STH_secondChance_event.4`)
- depth 2: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.5.md) (`STH_secondChance_event.5`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.6.md) (`STH_secondChance_event.6`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) (`STH_secondChance_event.7`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.8.md) (`STH_secondChance_event.8`)
- depth 4: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.9.md) (`STH_secondChance_event.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
