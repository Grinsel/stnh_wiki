# Assimilation target lost

- **Type:** Event
- **ID:** `STH_borg.6207`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6207](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6207)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Assimilation target lost (text key `STH_borg.6207.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle2` ([image](https://www.stnewhorizons.org/pictures/borgBattle2.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Efforts to assimilate the \[borg_invaded_ship.GetName\] were unsuccessful. All drones assigned to this task have been neutralized by enemy defenders. Resetting target priority and updating drone expenditure projections to compensate.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Effects

- Small Fixed Crew Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [Borg presence detected on our ship](https://www.stnewhorizons.org/ai/events/STH_borg.6201.md) (`STH_borg.6201`) - via option 2 "Prepare to defend the ship."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md)
- depth 1: [Borg presence detected on our ship](https://www.stnewhorizons.org/ai/events/STH_borg.6201.md) (`STH_borg.6201`)
- depth 2: [Assimilation target destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.6006.md) (`STH_borg.6006`)
- depth 2: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6203.md) (`STH_borg.6203`)
- depth 2: [Ship repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.6206.md) (`STH_borg.6206`)
- depth 2: [Assimilation target lost](https://www.stnewhorizons.org/ai/events/STH_borg.6207.md) (`STH_borg.6207`) <- **this event**
- depth 2: [`STH_borg.6208`](https://www.stnewhorizons.org/ai/events/STH_borg.6208.md)
- depth 3: [Ship lost to the Borg Collective](https://www.stnewhorizons.org/ai/events/STH_borg.6205.md) (`STH_borg.6205`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
