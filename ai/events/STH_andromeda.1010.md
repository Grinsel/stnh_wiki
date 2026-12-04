# Intercepted Transmission

- **Type:** Event
- **ID:** `STH_andromeda.1010`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1010](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Intercepted Transmission (text key `STH_andromeda.1010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `extradimensional_room`
- **Source file:** `STH_andromedan_events.txt`

## Description

We... are the Andromedans... all life in this Galaxy will end at our hands... prepare for your doom.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: Event Target:Andromeda Invaders

## Options (1)

1. What is happening?

## Option 1 of 1: What is happening?

Button text key: `STH_andromeda.1010.a`

## Triggered By (2)

Events that fire this event:

- [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1007.md) (`STH_andromeda.1007`) - via its own effects (not a specific option)
- [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1009.md) (`STH_andromeda.1009`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1007.md) (`STH_andromeda.1007`)
- depth 5: [Intercepted Transmission](https://www.stnewhorizons.org/ai/events/STH_andromeda.1010.md) (`STH_andromeda.1010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
