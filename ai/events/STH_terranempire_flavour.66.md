# The Interregnum

- **Type:** Event
- **ID:** `STH_terranempire_flavour.66`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.66](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.66)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Interregnum (text key `STH_terranempire_flavour.66.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terranExecution` ([image](https://www.stnewhorizons.org/pictures/terranExecution.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

After many weeks of waiting for news about one of the most severe threats to the throne, \[TerranThreat.GetTitle\] \[TerranThreat.GetName\], an encoded signal from the assassination team has reported that their mission has been a failure and their agonizer implants have all activated, resulting in death.

\[TerranThreat.GetName\] has recorded a message showing their deaths, which has bolstered your enemies resolve.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- ruler exists

## Options (1)

1. They will be coming.

## Option 1 of 1: They will be coming.

Button text key: `STH_terranempire_flavour.66.a`

### Effects

- Trigger event [STH_terranempire_flavour.25](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) after 14 days (random delay up to 14 days)

### Triggers events

- [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md)

## Triggered By (1)

Events that fire this event:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`) - via option 3 "Assassinate major rival."

## Triggers (1)

Events this event fires:

- [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.66.md) (`STH_terranempire_flavour.66`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
