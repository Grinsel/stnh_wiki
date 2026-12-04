# Diplomatic Incident

- **Type:** Event
- **ID:** `STH_dominion_flavour.1117`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1117](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Diplomatic Incident (text key `STH_dominion_flavour.1117.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

We have now received a formal response from the \[From.GetName\] embassy here on \[Root.capital_scope.GetName\] and it seems they have accepted our response to the diplomatic incident between our two states. Whilst relations with them will have taken a hit, thankfully the damage done was not as bad as it could have been. The strange behaviour from the missing envoy has confused and puzzled all involved with them and the loss of their services will be felt by all involved in our foreign policy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"recent_country_dom_envoy_event"* is set
  - Remember this as target *"recent_country_dom_envoy_event"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_dominion_flavour.1120](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1120.md)

### Triggers events

- [Relationship Successfully Sabotaged](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1120.md) (`STH_dominion_flavour.1120`)

## Triggered By (2)

Events that fire this event:

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1114.md) (`STH_dominion_flavour.1114`) - via option 1 "Accept the apology."
- [Diplomatic Incident on \[dom_envoy_target_country.capital_scope.GetName\[](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md) (`STH_dominion_flavour.1116`) - via option 1 "Accept the apology."

## Triggers (1)

Events this event fires:

- [Relationship Successfully Sabotaged](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1120.md) (`STH_dominion_flavour.1120`) - from option 1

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
- depth 12: [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`)
- depth 13: [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md)
- depth 14: [Diplomatic Incident on \[dom_envoy_target_country.capital_scope.GetName\[](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md) (`STH_dominion_flavour.1116`)
- depth 15: [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1117.md) (`STH_dominion_flavour.1117`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
