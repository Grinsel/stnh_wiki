# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1040`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1040](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

The strength of the \[Root.GetName\] is divided between the Imperial Fleet and the Great House's militias.

While it may look advantageous to bring the resources of the Houses under the direct control of the High Council, it is often the case that each House can operate their own fleets more efficiently.

As \[Root.GetRulerTitle\] you may contribute resources to the militias to construct and operate their own fleets. Alternatively, resources can be withdrawn and used to construct ships under the control of the Imperial Fleet.

As you may expect, the Great Houses themselves will react accordingly depending on your choice...

Each level of contribution will increase the amount of vessels that the Houses are able to construct themselves for their militias, which in turn is based upon the amount of planets and systems they own themselves.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Options (3)

1. Contribute resources to the militias.
2. Withdraw resources for the Imperial Fleet.
3. Back.

## Option 1 of 3: Contribute resources to the militias.

Button text key: `STH_klingon_mechanics.1040.a`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1042](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md) (`STH_klingon_mechanics.1042`)

## Option 2 of 3: Withdraw resources for the Imperial Fleet.

Button text key: `STH_klingon_mechanics.1040.b`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1042](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md) (`STH_klingon_mechanics.1042`)

## Option 3 of 3: Back.

Button text key: `STH_klingon_mechanics.1040.z`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics.1010](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)

## Triggered By (2)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1041.md) (`STH_klingon_mechanics.1041`) - via option 4 "Back."
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md) (`STH_klingon_mechanics.1042`) - via option 23 "Back."

## Triggers (2)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - from option 3
- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1042.md) (`STH_klingon_mechanics.1042`) - from option 1, option 2

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1040.md) (`STH_klingon_mechanics.1040`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
