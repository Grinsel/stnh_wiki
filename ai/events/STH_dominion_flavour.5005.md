# Dominion Membership rejected

- **Type:** Event
- **ID:** `STH_dominion_flavour.5005`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5005](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Dominion Membership rejected (text key `STH_dominion_flavour.5005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Founder, on behalf of \[dominionAccessionState.GetName\], we are a strong and proud people and we will not be bullied into making decisions that to not work in our best interests. No matter how many Jem'Hadar ships we spot at our borders we shall remain independent.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominionAccessionState"* is set
  - Remember this as target *"dominionAccessionState"*
  - Remove country flag *"dominionAccessionState"*
  - Set country flag *"dominionAccessionStateRejected"* (3600 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"dominionAccessionState"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"dominionAccessionStateRuler"*

## Options (1)

1. You will regret this choice.

## Option 1 of 1: You will regret this choice.

Button text key: `STH_dominion_flavour.5005.a`

### Effects

- **Response text:** STH Dominion Flavour.5004.A.Response
- **Add Casus Belli:**
  - Type: Cb Subjugation
  - Who: Event Target:DominionAccessionState
  - `days = 360`

## Triggered By (1)

Events that fire this event:

- [Dominion Membership rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5003.md) (`STH_dominion_flavour.5003`) - via option 3 "Nobody rejects the Dominion, you will join by force."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 17.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`)
- depth 13: [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md)
- depth 14: [New Member of the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5002.md) (`STH_dominion_flavour.5002`)
- depth 15: [Dominion Membership Accepted](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5004.md) (`STH_dominion_flavour.5004`)
- depth 16: [Dominion Membership rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5003.md) (`STH_dominion_flavour.5003`)
- depth 17: [Dominion Membership rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5005.md) (`STH_dominion_flavour.5005`) <- **this event**

## Flags set by this event

`dominionAccessionStateRejected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
