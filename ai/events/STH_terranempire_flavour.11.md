# Assassination Attempt

- **Type:** Event
- **ID:** `STH_terranempire_flavour.11`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.11](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.11)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** Assassination Attempt (text key `STH_terranempire_flavour.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `STH_terranAssassination2` ([image](https://www.stnewhorizons.org/pictures/terranAssassination2.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

After a brutal fight with multiple casualties on both sides, \[Root.Leader.GetName\] has been killed by \[From.GetName\] \[From.GetHerHim\]self. With compliments from the Imperial Starfleet Command, \[From.GetSheHe\] has now taken \[From.GetHerHis\] rightfully earned status as the commanding officer of the \[Root.GetFleetName\].

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_terranempire_flavour.11.a`

**Tooltip:** *\[Root.Leader.GetName\] dies. \[From.GetName\] takes command of the \[Root.GetFleetName\].* (key `terran_successful_assassination_tooltip.name`)

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_terranempire_flavour.14](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.14.md) after 27200 days (random delay up to 14500 days)
  - **Kill leader:**
    - Show Notification: **no**
  - Set Leader: TerranAssassin

### Triggers events

- [`STH_terranempire_flavour.14`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.14.md)

## Triggered By (1)

Events that fire this event:

- [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.10.md) (`STH_terranempire_flavour.10`) - via option 1 "The strongest shall prevail!"

## Triggers (1)

Events this event fires:

- [`STH_terranempire_flavour.14`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.14.md) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.10.md) (`STH_terranempire_flavour.10`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.10.md) (`STH_terranempire_flavour.10`)
- depth 1: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.11.md) (`STH_terranempire_flavour.11`) <- **this event**
- depth 1: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.12.md) (`STH_terranempire_flavour.12`)
- depth 1: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.13.md) (`STH_terranempire_flavour.13`)
- depth 1: [`STH_terranempire_flavour.14`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.14.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
