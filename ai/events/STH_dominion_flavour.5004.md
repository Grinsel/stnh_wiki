# Dominion Membership Accepted

- **Type:** Event
- **ID:** `STH_dominion_flavour.5004`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5004](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Dominion Membership Accepted (text key `STH_dominion_flavour.5004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Greetings Founder, on behalf of \[dominionAccessionState.GetName\], we formally apologise to the benevolent Dominion for any offence created, we were wrong to reject the offer of membership and would like to formally resume the process to join the Dominion.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominionAccessionState"* is set
  - Remember this as target *"dominionAccessionState"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"dominionAccessionState"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"dominionAccessionStateRuler"*

## Options (1)

1. A wise decision.

## Option 1 of 1: A wise decision.

Button text key: `STH_dominion_flavour.5004.a`

### Effects

- **Response text:** STH Dominion Flavour.5004.A.Response
- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.5002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5002.md) after 400 days (random delay up to 50 days)

### Triggers events

- [New Member of the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5002.md) (`STH_dominion_flavour.5002`)

## Triggered By (1)

Events that fire this event:

- [Dominion Membership rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5003.md) (`STH_dominion_flavour.5003`) - via option 3 "Nobody rejects the Dominion, you will join by force."

## Triggers (1)

Events this event fires:

- [New Member of the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5002.md) (`STH_dominion_flavour.5002`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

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
- depth 15: [Dominion Membership Accepted](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5004.md) (`STH_dominion_flavour.5004`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
