# sth_start.73

- **Type:** Event
- **ID:** `sth_start.73`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.73](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.73)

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
    - Random Start Empire: **yes**
    - Is AI-controlled
    - **Not:** Has Pre Ftl Age: Warp-capable Age
    - **None of these:**
      - Country flag *"garidian_republic"* is set
      - Country flag *"vulcan_high_command"* is set
      - Country flag *"andorian_empire"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"pralor_auxiliary"* is set
      - Country flag *"cravic_imperative"* is set
      - Country flag *"kazon_sects"* is set
      - Country flag *"trabe_alliance"* is set
      - Country flag *"undine_vanguard"* is set
      - Country flag *"andine_illuminatus"* is set
      - Country flag *"malon_sanctity"* is set
      - Country flag *"vidiian_sodality"* is set
      - Country flag *"lyran_star_empire"* is set
      - Country flag *"hydran_kingdom"* is set
      - Country flag *"devorian_solidarity"* is set
      - Country flag *"tholian_assembly"* is set
      - Country flag *"teplan_union"* is set
      - Country flag *"elaurian_auditorium"* is set
  - **If the following is true:**
    - Country flag *"sth_minor_country"* is set
  - **Then do:**
    - Set Starting Resources: **yes**
    - *Log: "Minor to Static Civic: \[This.GetName\] - \[This.Capital.GetName\]"*
    - Force Add Civic: Domestic Focus
    - Set country flag *"start_73_static_minor"*

## Triggered By (1)

Events that fire this event:

- [Good. Let them keep watching the wrong stars.](https://www.stnewhorizons.org/ai/events/sth_start.50.md) (`sth_start.50`) - via option 11 "(Randomly Convert:) Minor Empires to Static Empires."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`sth_pulse.400`](https://www.stnewhorizons.org/ai/events/sth_pulse.400.md)
- depth 4: [Good. Let them keep watching the wrong stars.](https://www.stnewhorizons.org/ai/events/sth_start.50.md) (`sth_start.50`)
- depth 5: [`sth_start.73`](https://www.stnewhorizons.org/ai/events/sth_start.73.md) <- **this event**

## Flags set by this event

`start_73_static_minor`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
