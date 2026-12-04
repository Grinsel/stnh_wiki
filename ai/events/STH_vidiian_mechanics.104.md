# STH_vidiian_mechanics.104

- **Type:** Event
- **ID:** `STH_vidiian_mechanics.104`
- **Listed in:** [Events > STH_vidiian_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.104](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_mechanics` (faction: vidiian, category: misc, 8 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_vidiian_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"phageCure"* is set
- **Any Owned Pop Group:**
  - Has trait **The Phage**
- Species class is **Humanoid**
- **Not:** Country flag *"phageCureResearchInProgress"* is set
- **Any Owned Pop Group:**
  - Has trait **Organic**
  - **Has Citizenship Type:**
    - Type: Slaves
  - **Has Slavery Type:**
    - Type: Orderlies
  - **Not:** Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **Any Owned Pop Group:**
      - Has trait **Organic**
      - **Not:** Species class is **Humanoid**
  - Remember this as target *"vidiianOrganHarvesting_organ_storage_pop_planet"*
  - **Random Owned Pop Group:**
    - **Where:**
      - Has trait **Organic**
      - **Has Citizenship Type:**
        - Type: Slaves
      - **Has Slavery Type:**
        - Type: Orderlies
      - **Not:** Species class is **Humanoid**
    - Remember this as target *"vidiianOrganHarvesting_organ_storage_pop"*
    - **The species:**
      - Remember this as target *"vidiianOrganHarvesting_organ_storage_pop_species"*
    - **If the following is true:**
      - The owner exists
    - **Then do:**
      - **The owner:**
        - Trigger event [STH_vidiian_mechanics.105](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.105.md) after 7 days (random delay up to 31 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.105.md) (`STH_vidiian_mechanics.105`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 18.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`)
- depth 11: [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`)
- depth 12: [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.91.md) (`STH_caretaker.91`)
- depth 13: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.4.md) (`STH_vidiian_story.4`)
- depth 14: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.5.md) (`STH_vidiian_story.5`)
- depth 15: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.109.md) (`STH_vidiian_mechanics.109`)
- depth 16: [Scientists have arrived...](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.106.md) (`STH_vidiian_mechanics.106`)
- depth 17: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.105.md) (`STH_vidiian_mechanics.105`)
- depth 18: [`STH_vidiian_mechanics.104`](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.104.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
