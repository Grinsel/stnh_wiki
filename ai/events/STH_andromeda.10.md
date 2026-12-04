# Future Starfleet base set up

- **Type:** Event
- **ID:** `STH_andromeda.10`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.10](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Future Starfleet base set up (text key `STH_andromeda.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federation_flag_32` ([image](https://www.stnewhorizons.org/pictures/federation_flag_32.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

Admiral Vance has confirmed that his teams have set up a base of operations close to \[Root.Capital_scope.GetName\] and they should be able to periodically bring additional ships to aid us in the battle against the Andromedan Invasion fleets.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (2)

Events that fire this event:

- [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`) - via option 3 "Your help is most welcome."
- [Incoming hail from Starfleet](https://www.stnewhorizons.org/ai/events/STH_andromeda.9.md) (`STH_andromeda.9`) - via option 3 "Your help is most welcome."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [Future Starfleet base set up](https://www.stnewhorizons.org/ai/events/STH_andromeda.10.md) (`STH_andromeda.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
