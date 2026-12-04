# Interspecies Medical Exchange

- **Type:** Event
- **ID:** `STH_agency.8`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.8](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** Interspecies Medical Exchange (text key `STH_agency.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_IME1` ([image](https://www.stnewhorizons.org/pictures/IME1.webp))
- **Source file:** `STH_agency_events.txt`

## Description

The \[From.GetName\]'s government has decided to join the Interspecies Medical Exchange programme.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"ignoreIME"* is set

## Options (2)

1. Understood.
2. This does not concern us.

## Option 1 of 2: Understood.

Button text key: `UNDERSTOOD`

## Option 2 of 2: This does not concern us.

Button text key: `STH_agency.8.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"ignoreIME"* (25 years)

### Flags set

`ignoreIME`

## Triggered By (1)

Events that fire this event:

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.5.md) (`STH_agency.5`) - via option 1 "Join the Interspecies Medical Exchange."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`)
- depth 10: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.5.md) (`STH_agency.5`)
- depth 11: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.8.md) (`STH_agency.8`) <- **this event**

## Flags set by this event

`ignoreIME`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
