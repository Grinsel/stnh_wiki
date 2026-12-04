# Host died during the joining

- **Type:** Event
- **ID:** `STH_trill_mechanics.22`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.22](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** Host died during the joining (text key `STH_trill_mechanics.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_trillDeath` ([image](https://www.stnewhorizons.org/pictures/trillDeath.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description

The unthinkable has happened, despite all the preparation and tests the joining process was not successful and the joining did not happen correctly. Unfortunately the host died, but the Symbiont was saved, but will be traumatised by the process.

This is a sad day for all Trill.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **The source's source:**
  - Set leader flag *"trill_host_died_joining"*
  - **Kill leader:**
    - Show Notification: **yes**
- **The source:**
  - Set leader flag *"symbiont_host_died_during_joining"*
  - Gain trait: **Post-traumatic Stress**
  - -400 Add Experience

### Flags set

`symbiont_host_died_during_joining`, `trill_host_died_joining`

## Triggered By (1)

Events that fire this event:

- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md) (`STH_trill_mechanics.21`) - via option 1 "\[trill_host_recruit_1.GetName\].", option 2 "\[trill_host_recruit_2.GetName\].", option 3 "\[trill_host_recruit_3.GetName\].", option 4 "\[trill_host_recruit_4.GetName\].", option 5 "\[trill_host_recruit_5.GetName\]."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 9: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)
- depth 10: [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.20.md) (`STH_trill_mechanics.20`)
- depth 11: [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md) (`STH_trill_mechanics.21`)
- depth 12: [Host died during the joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.22.md) (`STH_trill_mechanics.22`) <- **this event**

## Flags set by this event

`symbiont_host_died_during_joining`, `trill_host_died_joining`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
