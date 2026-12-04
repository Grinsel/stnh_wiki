# Relationship Successfully Sabotaged

- **Type:** Event
- **ID:** `STH_dominion_flavour.1120`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1120](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Relationship Successfully Sabotaged (text key `STH_dominion_flavour.1120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The link is once again whole and rejoices in the success of our infiltration. As predicted the solids are so easily set against each other and fall into their familiar habits of squabbling and infighting. Our efforts to destabilize key relationships will prove highly beneficial for the Dominion should we wish to take advantage.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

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

- Small Fixed Influence Reward: **yes**

## Triggered By (2)

Events that fire this event:

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1117.md) (`STH_dominion_flavour.1117`) - via option 1 "Understood."
- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1118.md) (`STH_dominion_flavour.1118`) - via option 1 "Understood."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 15: [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1117.md) (`STH_dominion_flavour.1117`)
- depth 16: [Relationship Successfully Sabotaged](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1120.md) (`STH_dominion_flavour.1120`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
