# Second Chance

- **Type:** Event
- **ID:** `STH_secondChance_event.8`
- **Listed in:** [Events > STH_secondChance_event](https://www.stnewhorizons.org/ai/events/groups/sth-secondchance-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.8](https://www.stnewhorizons.org/events.html?namespace=STH_secondChance_event&selectedEvent=STH_secondChance_event.8)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_secondChance_event` (faction: generic, category: anomaly, 9 events)
- **Title:** Second Chance (text key `STH_secondChance_event.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_secondChances4` ([image](https://www.stnewhorizons.org/pictures/secondChances4.webp))
- **Source file:** `STH_anomaly_secondChance.txt`

## Description

\[transporterClone.GetName\]'s duplicate was unable to repair the power conduit in the research station. When \[transporterClone.GetSheHe\] moved to repair the conduit, a bridging structure collapsed leaving \[transporterClone.GetHerHim\] stranded. The original \[transporterClone.GetName\] beamed down and was able to save \[transporterClone.GetHerHis\] duplicate from the chasm, but there was not enough time to also retrieve the data before the transport window closed.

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

1. Scientific data is not worth wasting a life.

## Option 1 of 1: Scientific data is not worth wasting a life.

Button text key: `STH_secondChance_event.8.a`

### Effects

- **The leader:**
  - +200 Add Experience

## Triggered By (1)

Events that fire this event:

- [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.5.md) (`STH_secondChance_event.5`) - via option 2 "Make it so."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.1.md) (`STH_secondChance_event.1`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.2.md) (`STH_secondChance_event.2`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.3.md) (`STH_secondChance_event.3`)
- depth 1: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.4.md) (`STH_secondChance_event.4`)
- depth 2: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.5.md) (`STH_secondChance_event.5`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.6.md) (`STH_secondChance_event.6`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.7.md) (`STH_secondChance_event.7`)
- depth 3: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.8.md) (`STH_secondChance_event.8`) <- **this event**
- depth 4: [Second Chance](https://www.stnewhorizons.org/ai/events/STH_secondChance_event.9.md) (`STH_secondChance_event.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
