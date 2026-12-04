# The Interregnum

- **Type:** Event
- **ID:** `STH_terranempire_flavour.74`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.74](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.74)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Interregnum (text key `STH_terranempire_flavour.74.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terranExecution` ([image](https://www.stnewhorizons.org/pictures/terranExecution.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

The Terran military is the bastion against alien invasion, however many positions are filled by those who have their own ambitions.

By careful maneuvering, utilising their knowledge of military matters, \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] has managed to relocate those most dangerous to their position to other roles within the military. Whilst not a perfect defense against any coup, it should at least slow them down.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- ruler exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ruler:**
  - Remember this as target *"terranEmperor"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_terranempire_flavour.74.a`

## Triggered By (1)

Events that fire this event:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`) - via option 7 "Reform Terran military structure."

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.74.md) (`STH_terranempire_flavour.74`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
