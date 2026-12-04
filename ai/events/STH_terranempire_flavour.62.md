# The Interregnum

- **Type:** Event
- **ID:** `STH_terranempire_flavour.62`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.62](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.62)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Interregnum (text key `STH_terranempire_flavour.62.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `STH_terranAssassination1` ([image](https://www.stnewhorizons.org/pictures/terranAssassination1.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

Despite the significant resources spent, it seems not everyone was happy with their 'gifts', and there are mutterings about rebellion.

Only time will tell...

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- ruler exists

## Options (1)

1. Foolish subjects, I rule this Empire!

## Option 1 of 1: Foolish subjects, I rule this Empire!

Button text key: `STH_terranempire_flavour.62.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **1:**
      - Trigger event [STH_terranempire_flavour.25](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) after 30 days (random delay up to 90 days)
    - **1:**
      - Trigger event [STH_MirrorUniverse_event.86](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.86.md) after 30 days (random delay up to 90 days)

### Triggers events

- [Civil War!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.86.md) (`STH_MirrorUniverse_event.86`)
- [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md)

## Triggered By (2)

Events that fire this event:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`) - via option 1 "Bribe opponents with gifts.", option 2 "Lavish opponents with gifts."
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.61.md) (`STH_terranempire_flavour.61`) - via option 1 "No, they have had enough."

## Triggers (2)

Events this event fires:

- [Civil War!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.86.md) (`STH_MirrorUniverse_event.86`) - from option 1
- [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) (`STH_terranempire_flavour.62`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
