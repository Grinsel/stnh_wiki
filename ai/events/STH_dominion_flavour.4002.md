# Offer Rejected

- **Type:** Event
- **ID:** `STH_dominion_flavour.4002`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.4002](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.4002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Offer Rejected (text key `STH_dominion_flavour.4002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The sheer audacity of \[dom_member_target_country.GetName\], they have rejected our offer to join the Dominion and scorned the welcoming offer from the Founders. This affront to the Founders power cannot be allowed to continue unchallenged. Should we declare war or allow them this one transgression.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_member_target_country"* is set
  - Remember this as target *"dom_member_target_country"*

## Options (2)

1. Declare War.
2. No war for now.

## Option 1 of 2: Declare War.

Button text key: `STH_dominion_flavour.4002.a`

### Shows if

The option is only shown if:

- **Any one of:**
  - Is player-controlled
  - **Not:** Global flag *"STH_canon_mode_on"* is set
  - **Target "dom member target country":**
    - **None of the following:**
      - **Any Situation:**
        - Is Situation Type: The Gamma Quadrant.

### Effects

- **Add Casus Belli:**
  - Type: Cb Subjugation
  - Who: Event Target:Dom Member Target Country
  - `days = 360`
- **Declare War:**
  - **Target:** event_target:dom_member_target_country
  - Attacker War Goal: Wg Subjugation
- **For every country:**
  - **Where:**
    - Has communications with Target "the dominion"
    - **None of these:**
      - Is the same as Target "the dominion"
      - Country flag *"dom_member_target_country"* is set
  - Trigger event [STH_dominion_flavour.4004](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4004.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x5)** if
  - Relative power: \[{"who":"event_target:dom_member_target_country"},{"value":{"\>=":"equivalent"}}\]
- **Less likely (x0.25)** if
  - Country flag *"major_faction"* is set OR Country flag *"krenim_imperium"* is set OR Country flag *"haakonian_order"* is set
- **Less likely (x0.5)** if Country flag *"significant_power"* is set

### Triggers events

- [\[dom_member_target_country.GetName\] have rejected the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4004.md) (`STH_dominion_flavour.4004`)

## Option 2 of 2: No war for now.

Button text key: `STH_dominion_flavour.4002.b`

### Effects

- **Add Casus Belli:**
  - Type: Cb Subjugation
  - Who: Event Target:Dom Member Target Country
  - `days = 360`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2.5`
- **More likely (x100)** if Is at war
- **More likely (x10)** if Country flag *"vidiian_sodality"* is set AND Country flag *"haakonian_order"* is set
- **More likely (x1.5)** if
  - **Target "dom member target country":**
    - Country flag *"major_faction"* is set OR Country flag *"significant_power"* is set

## Triggered By (1)

Events that fire this event:

- [Greetings from your neighbours the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4001.md) (`STH_dominion_flavour.4001`) - via option 2 "We reject your offer."

## Triggers (1)

Events this event fires:

- [\[dom_member_target_country.GetName\] have rejected the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4004.md) (`STH_dominion_flavour.4004`) - from option 1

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
- depth 14: [Offer Rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4002.md) (`STH_dominion_flavour.4002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
