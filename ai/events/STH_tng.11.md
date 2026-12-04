# STH_tng.11

- **Type:** Event
- **ID:** `STH_tng.11`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.11](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_klingon_story.3000](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md) after 15840 days (random delay up to 360 days)
  - Trigger event [STH_tng.54](https://www.stnewhorizons.org/ai/events/STH_tng.54.md) after 3960 days (random delay up to 30 days)
  - Trigger event [STH_redemption.1](https://www.stnewhorizons.org/ai/events/STH_redemption.1.md) after 23400 days (random delay up to 360 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Set country flag *"romulan_tng_events"*
  - Set country flag *"romulan_zhat_vash_active"*
  - Trigger event [STH_tomed.2](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) after 3600 days (random delay up to 180 days)
  - Trigger event [STH_nemesis.20](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) after 26900 days (random delay up to 180 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - Set country flag *"enhanced_borg_bombardment"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Set country flag *"sth_generations_event_p2"*
  - Set country flag *"leader_lost_to_nexus"*
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Sol Mars
    - Remember this globally as target *"utopia_planitia_planet"*
  - Trigger event [STH_federation_council.103](https://www.stnewhorizons.org/ai/events/STH_federation_council.103.md) after 30 days
  - Trigger event [STH_tng.50](https://www.stnewhorizons.org/ai/events/STH_tng.50.md) after 60 days
  - Trigger event [STH_shipyards.528](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) after 62 days
  - Trigger event [STH_tng.15](https://www.stnewhorizons.org/ai/events/STH_tng.15.md) after 5 days
- **Pick a random system:**
  - **Where:**
    - Star flag *"altamid_system"* is set
  - Remove star flag *"event_sealed"*
  - Remove modifier **"Sealed System"**

## Triggered By (1)

Events that fire this event:

- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - via option 3 "Create recommended Minors and Warp-Capables.", option 4 "Create all Minors and Warp-Capables."

## Triggers (9)

Events this event fires:

- [`STH_federation_council.103`](https://www.stnewhorizons.org/ai/events/STH_federation_council.103.md) - from the event's own effects (not a specific option)
- [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md) - from the event's own effects (not a specific option)
- [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`) - from the event's own effects (not a specific option)
- [`STH_redemption.1`](https://www.stnewhorizons.org/ai/events/STH_redemption.1.md) - from the event's own effects (not a specific option)
- [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`) - from the event's own effects (not a specific option)
- [Romulan Neutral Zone](https://www.stnewhorizons.org/ai/events/STH_tng.15.md) (`STH_tng.15`) - from the event's own effects (not a specific option)
- [The Enterprise-B](https://www.stnewhorizons.org/ai/events/STH_tng.50.md) (`STH_tng.50`) - from the event's own effects (not a specific option)
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_tng.54.md) (`STH_tng.54`) - from the event's own effects (not a specific option)
- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) <- **this event**

## Flags set by this event

`enhanced_borg_bombardment`, `leader_lost_to_nexus`, `romulan_tng_events`, `romulan_zhat_vash_active`, `sth_generations_event_p2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
