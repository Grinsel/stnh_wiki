# sth_tng_tech.1

- **Type:** Event
- **ID:** `sth_tng_tech.1`
- **Listed in:** [Events > sth_tng_tech](https://www.stnewhorizons.org/ai/events/groups/sth-tng-tech.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_tng_tech&selectedEvent=sth_tng_tech.1](https://www.stnewhorizons.org/events.html?namespace=sth_tng_tech&selectedEvent=sth_tng_tech.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_tng_tech` (faction: generic, category: misc, 8 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_scenario_tech.txt`

## Trigger Conditions

The event can only fire if:

- Is Tng Era: OR Has Tng Era Mirror Scenario:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_tng_tech.1"*
- **For every country:**
  - **Where:**
    - Is AI-controlled
    - Country flag *"major_faction"* is set
    - **None of these:**
      - Country flag *"starting_techs_added_via_start"* is set
      - Country flag *"tng_init_start"* is set
  - Grant All Tier 4 5: **yes**
  - Set country flag *"tng_techs_added"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sheliak_corporate"* is set
    - **Not:** Country flag *"tng_sheliak_techs_added"* is set
  - Add Tng Sheliak Tech: **yes**
  - Set country flag *"tng_sheliak_techs_added"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"tholian_assembly"* is set
    - **Not:** Country flag *"tng_tholian_techs_added"* is set
  - Add Tng Tholian Tech: **yes**
  - Set country flag *"tng_tholian_techs_added"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"haakonian_order"* is set
    - **Not:** Country flag *"tng_haakonian_techs_added"* is set
  - Add Tng Haakonian Tech: **yes**
  - Set country flag *"tng_haakonian_techs_added"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengi_alliance"* is set
    - **Not:** Country flag *"tng_ferengi_techs_added"* is set
  - Add Tng Ferengi Tech: **yes**
  - Set country flag *"tng_ferengi_techs_added"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"krenim_imperium"* is set
    - **Not:** Country flag *"tng_krenim_techs_added"* is set
  - Add Tng Krenim Tech: **yes**
  - Set country flag *"tng_krenim_techs_added"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"suliban_cabal"* is set
    - **Not:** Country flag *"tng_suliban_techs_added"* is set
  - Add Tng Suliban Tech: **yes**
  - Set country flag *"tng_suliban_techs_added"*
- **For every country:**
  - **Where:**
    - Is Romulan Tech Empire: **yes**
    - **Not:** Country flag *"tng_rom_techs_added"* is set
  - Add Tng Romulan Tech Empire Tech: **yes**
  - Set country flag *"tng_rom_techs_added"*
- **For every country:**
  - **Where:**
    - Country flag *"confederacy_of_earth"* is set
    - **Not:** Country flag *"tng_confed_techs_added"* is set
  - Add Tng Human Techs: **yes**
  - Set country flag *"tng_confed_techs_added"*
- **For every country:**
  - **Where:**
    - Country flag *"united_federation_of_planets_tng"* is set
    - **Not:** Country flag *"tng_fed_techs_added"* is set
  - Add Tng Human Techs: **yes**
  - Set country flag *"tng_fed_techs_added"*
- **For every country:**
  - **Where:**
    - Has a drone authority
    - **Not:** Country flag *"tng_drone_techs_added"* is set
  - Add Tng Drone Tech: **yes**
  - Set country flag *"tng_drone_techs_added"*
- Trigger event [sth_tng_tech.2](https://www.stnewhorizons.org/ai/events/sth_tng_tech.2.md)

## Triggered By (1)

Events that fire this event:

- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`) - via option 2 "Create all major countries.", option 3 "Create all major countries."

## Triggers (1)

Events this event fires:

- [`sth_tng_tech.2`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.2.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- depth 3: [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`)
- depth 4: [`sth_tng_tech.1`](https://www.stnewhorizons.org/ai/events/sth_tng_tech.1.md) <- **this event**

## Flags set by this event

`tng_confed_techs_added`, `tng_drone_techs_added`, `tng_fed_techs_added`, `tng_ferengi_techs_added`, `tng_haakonian_techs_added`, `tng_krenim_techs_added`, `tng_rom_techs_added`, `tng_sheliak_techs_added`, `tng_suliban_techs_added`, `tng_techs_added`, `tng_tholian_techs_added`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
