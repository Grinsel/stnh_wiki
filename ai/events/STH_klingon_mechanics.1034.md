# Klingon High Council

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1034`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1034](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1034)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Klingon High Council (text key `STH_klingon_mechanics.1034.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

The \[From.GetName\] and \[FromFrom.GetName\] have negotiated an end to their feud, following the intervention of the \[Root.GetRulerTitle\].

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Remove Relation Flag:**
    - Who: Root.Fromfrom
    - Flag: HouseFeud
- **The source's source:**
  - **Remove Relation Flag:**
    - Who: Root.From
    - Flag: HouseFeud
- **The source:**
  - **Remove Opinion Modifier:**
    - Who: Root.Fromfrom
    - Modifier: Feuding Houses
- **The source's source:**
  - **Remove Opinion Modifier:**
    - Who: Root.From
    - Modifier: Feuding Houses

## Options (1)

1. Qo' maj...

## Option 1 of 1: Qo' maj...

Button text key: `STH_klingon_mechanics.1033.a`

### Effects

- Custom Gui: STH Yellow Option

## Triggered By (1)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1032.md) (`STH_klingon_mechanics.1032`) - via option 1 "Bestow honours.", option 2 "Provide resources.", option 3 "Appeal to their patriotism."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1030.md) (`STH_klingon_mechanics.1030`)
- depth 4: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1031.md) (`STH_klingon_mechanics.1031`)
- depth 5: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1032.md) (`STH_klingon_mechanics.1032`)
- depth 6: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1034.md) (`STH_klingon_mechanics.1034`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
