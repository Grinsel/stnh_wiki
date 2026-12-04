# STH_synthetics.214

- **Type:** Event
- **ID:** `STH_synthetics.214`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.214](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.214)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_synthetic_revolution_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Remember this as target *"ufp_target"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"awakened_synthetics"* is set
  - **Declare War:**
    - **Target:** event_target:ufp_target
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:klingon_empire
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:romulan_star_empire
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:cardassian_union
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:the_dominion
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:ferengi_alliance
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:sona_command
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:husnock_ascendency
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:morali_states
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:suliban_cabal
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:kzinti_empire
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:hirogen_hunters
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:vidiian_sodality
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:tholian_assembly
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:breen_confederacy
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:fen_domar_states
    - Attacker War Goal: Wg Cleansing Vs Fe

## Triggered By (1)

Events that fire this event:

- [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.206.md) (`STH_synthetics.206`) - via option 1 "Understood."

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)
- depth 8: [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.200.md) (`STH_synthetics.200`)
- depth 9: [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.206.md) (`STH_synthetics.206`)
- depth 10: [`STH_synthetics.214`](https://www.stnewhorizons.org/ai/events/STH_synthetics.214.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
