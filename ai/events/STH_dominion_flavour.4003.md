# New member joins the Dominion

- **Type:** Event
- **ID:** `STH_dominion_flavour.4003`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.4003](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.4003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** New member joins the Dominion (text key `STH_dominion_flavour.4003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The leaders of \[dom_member_target_country.GetName\] have seen the wisdom of joining the mighty Dominion to serve at the whim of the Founders. This is another fabulous day in the history of the Dominion.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_member_target_country"* is set
  - Remember this as target *"dom_member_target_country"*
  - **Set Subject Of:**
    - Who: Event Target:The Dominion
    - Preset: Dominion Member World

## Options (1)

1. Welcome to the Dominion.

## Option 1 of 1: Welcome to the Dominion.

Button text key: `STH_dominion_flavour.4003.a`

### Effects

- Gain Energy Credits +500, Minerals +200, Influence +500, Unity +50
- **For every country:**
  - **Where:**
    - Has communications with Target "the dominion"
    - **None of these:**
      - Is the same as Target "the dominion"
      - Country flag *"dom_member_target_country"* is set
  - Trigger event [STH_dominion_flavour.4005](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4005.md) after 1 days

### Triggers events

- [\[dom_member_target_country.GetName\] have joined the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4005.md) (`STH_dominion_flavour.4005`)

## Triggered By (1)

Events that fire this event:

- [Greetings from your neighbours the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) (`STH_dominion_flavour.4001`) - via option 3 "We accept your offer."

## Triggers (1)

Events this event fires:

- [\[dom_member_target_country.GetName\] have joined the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4005.md) (`STH_dominion_flavour.4005`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 12: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4000.md) (`STH_dominion_flavour.4000`)
- depth 13: [Greetings from your neighbours the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) (`STH_dominion_flavour.4001`)
- depth 14: [New member joins the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4003.md) (`STH_dominion_flavour.4003`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
