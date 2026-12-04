# USS Resolute Refit Complete

- **Type:** Event
- **ID:** `STH_shipyards.530`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.530](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.530)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** USS Resolute Refit Complete (text key `STH_shipyards.530.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_centaur_class` ([image](https://www.stnewhorizons.org/pictures/centaur_class.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

Following an extensive refit conducted and overseen by renown scientist \[resolute_science_leader.GetName\] the USS Resolute is ready to fly again, with a brand new secondary hull incorporating an experimental warp drive system.

## Trigger Conditions

The event can only fire if:

- Is an Earth story empire OR Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Spawn Legend Resolute Refit: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Sth Advanced Shipyard Finish Construction: **yes**
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"resolute_refit_complete"*

### Flags set

`resolute_refit_complete`

## Triggered By (3)

Events that fire this event:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.8.md) (`STH_resolute.8`) - via option 1 "Approved."
- [Minor damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.13.md) (`STH_resolute.13`) - via option 3 "Approve the Refit."
- [Critical damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.14.md) (`STH_resolute.14`) - via option 2 "Send for Refit."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Scientist rescued, hostiles in pursuit!](https://www.stnewhorizons.org/ai/events/STH_resolute.10.md) (`STH_resolute.10`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Scientist rescued, hostiles in pursuit!](https://www.stnewhorizons.org/ai/events/STH_resolute.10.md) (`STH_resolute.10`)
- depth 1: [Ship and Crew Lost](https://www.stnewhorizons.org/ai/events/STH_resolute.11.md) (`STH_resolute.11`)
- depth 1: [Ship and Crew Safe](https://www.stnewhorizons.org/ai/events/STH_resolute.12.md) (`STH_resolute.12`)
- depth 1: [Minor damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.13.md) (`STH_resolute.13`)
- depth 1: [Critical damage sustained](https://www.stnewhorizons.org/ai/events/STH_resolute.14.md) (`STH_resolute.14`)
- depth 1: [Ship destroyed](https://www.stnewhorizons.org/ai/events/STH_resolute.15.md) (`STH_resolute.15`)
- depth 2: [USS Resolute Refit Complete](https://www.stnewhorizons.org/ai/events/STH_shipyards.530.md) (`STH_shipyards.530`) <- **this event**
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.8.md) (`STH_resolute.8`)
- depth 4: [Scientist has een Rescued Successfully](https://www.stnewhorizons.org/ai/events/STH_resolute.7.md) (`STH_resolute.7`)
- depth 5: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_resolute.9.md) (`STH_resolute.9`)

## Flags set by this event

`resolute_refit_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
