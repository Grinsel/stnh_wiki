# Dominion involvement suspected!

- **Type:** Event
- **ID:** `STH_dominion_flavour.1123`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1123](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1123)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Dominion involvement suspected! (text key `STH_dominion_flavour.1123.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_changelingFound1` ([image](https://www.stnewhorizons.org/pictures/changelingFound1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Our internal security teams have uncovered what they believe to be a Dominion lead plot to destabilise relations between major powers that rival them. Evidence picked up from security footage suggests that our envoy was killed whilst on shore leave and replaced by a Changeling, who then proceeded to cause havoc whilst using the face of our former diplomat. Whilst the evidence is not concrete and the Vorta representatives have strongly denied such 'ridiculous claims' all evidence does point to this being the cause.

Our security services have recommended implementing a number of steps, including blood screenings and routine sweeps for shapeshifters, however these measures will be not be popular with our citizens.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"recent_country_dom_envoy_event"* is set
  - Remember this as target *"recent_country_dom_envoy_event"*

## Options (2)

1. Implement the extra measures.
2. We should not compromise who we are.

## Option 1 of 2: Implement the extra measures.

Button text key: `STH_dominion_flavour.1123.a`

### Effects

- Gain Influence -150, Unity -10
- Set country flag *"anti_changling_measures"* (750 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"recent_country_dom_envoy_event"* is set
  - **Add Casus Belli:**
    - Type: Cb Revenge
    - Who: Event Target:The Dominion
    - `days = 360`
  - Apply opinion modifier *"opinion_changeling_infiltration"* towards Target "the dominion"
- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_country"* is set
  - Apply opinion modifier *"opinion_changeling_infiltration"* towards Target "the dominion"
  - **Add Casus Belli:**
    - Type: Cb Revenge
    - Who: Event Target:The Dominion
    - `days = 360`
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_flavour.1124](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1124.md) after 3 days

### Triggers events

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1124.md) (`STH_dominion_flavour.1124`)

### Flags set

`anti_changling_measures`

## Option 2 of 2: We should not compromise who we are.

Button text key: `STH_dominion_flavour.1123.b`

### Effects

- Small Fixed Unity Reward: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_flavour.1124](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1124.md) after 3 days

### Triggers events

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1124.md) (`STH_dominion_flavour.1124`)

## Triggered By (1)

Events that fire this event:

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1115.md) (`STH_dominion_flavour.1115`) - via option 3 "Open an investigation now."

## Triggers (1)

Events this event fires:

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1124.md) (`STH_dominion_flavour.1124`) - from option 1, option 2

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
- depth 14: [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1115.md) (`STH_dominion_flavour.1115`)
- depth 15: [Dominion involvement suspected!](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1123.md) (`STH_dominion_flavour.1123`) <- **this event**

## Flags set by this event

`anti_changling_measures`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
