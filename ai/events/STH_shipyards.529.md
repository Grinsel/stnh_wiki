# USS Resolute NCC-92317 Commissioned

- **Type:** Event
- **ID:** `STH_shipyards.529`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.529](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.529)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** USS Resolute NCC-92317 Commissioned (text key `STH_shipyards.529.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_centaur_class` ([image](https://www.stnewhorizons.org/pictures/centaur_class.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The ship was built during the Dominion War but by 2380 it operated as a science vessel on the edge of Federation space, before moving on to new adventures.

## Trigger Conditions

The event can only fire if:

- Is an Earth story empire OR Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Spawn Legend Resolute: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Sth Advanced Shipyard Finish Construction: **yes**
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"resolute_complete"*
- Set country flag *"resolute_comissioned"*

### Flags set

`resolute_comissioned`, `resolute_complete`

## Triggered By (2)

Events that fire this event:

- [USS Resolute Ready for Action](https://www.stnewhorizons.org/ai/events/STH_resolute.0.md) (`STH_resolute.0`) - via option 1 "Approve the Plan."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.31.md) (`STH_shipyards.31`) - via option 3 "USS Resolute NCC-92317."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.31.md) (`STH_shipyards.31`)
- depth 8: [USS Resolute NCC-92317 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.529.md) (`STH_shipyards.529`) <- **this event**

## Flags set by this event

`resolute_comissioned`, `resolute_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
