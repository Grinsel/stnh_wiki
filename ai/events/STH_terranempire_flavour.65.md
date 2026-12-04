# The Interregnum

- **Type:** Event
- **ID:** `STH_terranempire_flavour.65`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.65](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.65)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Interregnum (text key `STH_terranempire_flavour.65.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `STH_terranAssassination3` ([image](https://www.stnewhorizons.org/pictures/terranAssassination3.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

After many weeks of waiting for news about one of the most severe threats to the throne, \[TerranThreat.GetTitle\] \[TerranThreat.GetName\], an encoded signal from the assassination team has reported that their mission has been a success.

\[TerranThreat.GetName\] is no more, after suffering a horrific death that was recorded and distributed across numerous worlds. Word has spread to other rebellious leaders on what fate awaits traitorous scum.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- ruler exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: OR Leader Class: Scientist OR Leader Class: Official
  - Remember this as target *"TerranThreat"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_terranempire_flavour.65.a`

### Effects

- **Target "TerranThreat":**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`) - via option 3 "Assassinate major rival."

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.65.md) (`STH_terranempire_flavour.65`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
