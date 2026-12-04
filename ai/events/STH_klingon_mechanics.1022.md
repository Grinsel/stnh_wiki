# \[FromFrom.GetName\]'s Commission

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1022`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1022](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** \[FromFrom.GetName\]'s Commission (text key `STH_klingon_mechanics.1022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

Qapla', \[Root.GetRulerTitle\]. I am \[FromFrom.GetName\] of the \[From.GetName\] and I pledge my life in service of the \[Root.GetName\].

## Trigger Conditions

The event can only fire if:

- The source exists
- The source's source exists

## Options (1)

1. Qapla'!

## Option 1 of 1: Qapla'!

Button text key: `STH_klingon_mechanics.1022.a`

## Triggered By (1)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`) - via option 2 "Recruit \[houseLeader1.GetName\].", option 3 "Recruit \[houseLeader2.GetName\].", option 4 "Recruit \[houseLeader3.GetName\]."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1021.md) (`STH_klingon_mechanics.1021`)
- depth 4: [\[FromFrom.GetName\]'s Commission](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1022.md) (`STH_klingon_mechanics.1022`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
