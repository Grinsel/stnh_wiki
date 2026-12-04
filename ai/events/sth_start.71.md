# sth_start.71

- **Type:** Event
- **ID:** `sth_start.71`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.71](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.71)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Is a normal country
    - **None of these:**
      - Country flag *"united_earth"* is set
      - Country flag *"klingon_empire"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"cardassian_union"* is set
      - Country flag *"the_dominion"* is set
      - Country flag *"teplan_union"* is set
      - Country flag *"the_borg_collective"* is set
      - Country flag *"ferengi_alliance"* is set
      - Country flag *"tholian_assembly"* is set
      - Country flag *"breen_confederacy"* is set
      - Country flag *"krenim_imperium"* is set
      - Country flag *"husnock_ascendency"* is set
      - Country flag *"kazon_sects"* is set
      - Country flag *"andorian_empire"* is set
      - Country flag *"vulcan_high_command"* is set
      - Country flag *"tellarian_technocracy"* is set
      - Country flag *"sheliak_corporate"* is set
      - Country flag *"karemman_foundation"* is set
      - Country flag *"rakharian_free_states"* is set
      - Country flag *"bajoran_republic"* is set
      - Country flag *"gorn_empire"* is set
      - Country flag *"orion_free_states"* is set
      - Country flag *"sona_command"* is set
      - Country flag *"nyberrite_alliance"* is set
      - Country flag *"dosi_confederacy"* is set
      - Country flag *"cravic_imperative"* is set
      - Country flag *"pralor_auxiliary"* is set
      - Country flag *"talaxian_empire"* is set
      - Country flag *"turei_commonwealth"* is set
      - Country flag *"kobali_republic"* is set
      - Country flag *"hirogen_hunters"* is set
      - Country flag *"undine_vanguard"* is set
      - Country flag *"andine_illuminatus"* is set
      - Country flag *"hazari_tuatara"* is set
      - Country flag *"malon_sanctity"* is set
      - Country flag *"kinshaya_holy_order"* is set
      - Country flag *"elaurian_auditorium"* is set
      - Country flag *"trogoran_empire"* is set
    - Is AI-controlled
  - Erase Invalid Spawn System: **yes**
- Trigger event [sth_start.51](https://www.stnewhorizons.org/ai/events/sth_start.51.md)

## Triggered By (1)

Events that fire this event:

- [Good. Let them keep watching the wrong stars.](https://www.stnewhorizons.org/ai/events/sth_start.50.md) (`sth_start.50`) - via option 5 "(Developer Chosen) Reduce Main Empires to ~50%."

## Triggers (1)

Events this event fires:

- [`sth_start.51`](https://www.stnewhorizons.org/ai/events/sth_start.51.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`sth_pulse.400`](https://www.stnewhorizons.org/ai/events/sth_pulse.400.md)
- depth 4: [`sth_start.51`](https://www.stnewhorizons.org/ai/events/sth_start.51.md)
- depth 5: [`sth_start.71`](https://www.stnewhorizons.org/ai/events/sth_start.71.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
