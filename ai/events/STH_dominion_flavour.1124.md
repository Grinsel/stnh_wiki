# Diplomatic Incident

- **Type:** Event
- **ID:** `STH_dominion_flavour.1124`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1124](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1124)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Diplomatic Incident (text key `STH_dominion_flavour.1124.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_changelingFound2` ([image](https://www.stnewhorizons.org/pictures/changelingFound2.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

It seems the solids are not as foolish as we first thought and they have correctly deduced that one of our own was behind the actions of their envoy. Naturally the Vorta have strongly denied the allegations and rubbished the claims we would have any interest in harming our neighbours. It is likely that they will have improved their security measures making a further attempt to replace one of their envoys that much more difficult.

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

- Small Fixed Influence Cost: **yes**
- Apply opinion modifier *"opinion_concerned"* towards Target "recent country dom envoy event"

## Triggered By (1)

Events that fire this event:

- [Dominion involvement suspected!](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1123.md) (`STH_dominion_flavour.1123`) - via option 1 "Implement the extra measures.", option 2 "We should not compromise who we are."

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
- depth 14: [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1115.md) (`STH_dominion_flavour.1115`)
- depth 15: [Dominion involvement suspected!](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1123.md) (`STH_dominion_flavour.1123`)
- depth 16: [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1124.md) (`STH_dominion_flavour.1124`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
