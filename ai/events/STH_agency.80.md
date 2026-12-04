# Interspecies Medical Exchange

- **Type:** Event
- **ID:** `STH_agency.80`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.80](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.80)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** Interspecies Medical Exchange (text key `STH_agency.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_agency_events.txt`

## Description

We appreciate that funding the I.M.E. uses resources that could be spent elsewhere... but surely you see the benefit in cooperation?

## Trigger Conditions

The event can only fire if:

- Target "interspecies medical exchange" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"talkingToIME"*

## Options (2)

1. Withdraw from the I.M.E.
2. Back.

## Option 1 of 2: Withdraw from the I.M.E.

Button text key: `STH_agency.80.a`

### Effects

- **Response text:** Very well. Should you reconsider, the Interspecies Medical Exchange will of course make arrangements for the \[Root.GetName\] to re-join.
- Remove modifier **"Interspecies Medical Exchange"**
- ***Behind the scenes:***
  - Remove country flag *"IME_member"*
  - **For every country:**
    - **Where:**
      - Country flag *"IME_member"* is set
    - Trigger event [STH_agency.9](https://www.stnewhorizons.org/ai/events/STH_agency.9.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.9.md) (`STH_agency.9`)

## Option 2 of 2: Back.

Button text key: `STH_agency.80.z`

### Effects

- ***Behind the scenes:***
  - Remove country flag *"talkingToIME"*
  - Trigger event [STH_agency.50](https://www.stnewhorizons.org/ai/events/STH_agency.50.md)

### Triggers events

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`)

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"talkingToIME"*

## Triggered By (1)

Events that fire this event:

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`) - via option 3 "Leave the Interspecies Medical Exchange."

## Triggers (2)

Events this event fires:

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.9.md) (`STH_agency.9`) - from option 1
- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 10: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.80.md) (`STH_agency.80`) <- **this event**

## Flags set by this event

`talkingToIME`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
