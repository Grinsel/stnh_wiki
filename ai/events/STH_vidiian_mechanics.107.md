# The test subjects have escaped!

- **Type:** Event
- **ID:** `STH_vidiian_mechanics.107`
- **Listed in:** [Events > STH_vidiian_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.107](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.107)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_mechanics` (faction: vidiian, category: misc, 8 events)
- **Title:** The test subjects have escaped! (text key `STH_vidiian_mechanics.107.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:vidiianOrganHarvesting_organ_storage_pop_planet`
- **Picture:** `GFX_evt_ground_combat` ([image](https://www.stnewhorizons.org/pictures/ground_combat.webp))
- **Source file:** `STH_vidiian_mechanics.txt`

## Description

The \[vidiianOrganHarvesting_organ_storage_pop.GetSpeciesNamePlural\] slated for dissection have escaped custody and are rampaging across \[vidiianOrganHarvesting_organ_storage_pop_planet.GetName\]! After a sustained suppression effort, the majority of \[vidiianOrganHarvesting_organ_storage_pop.GetSpeciesName\] escapees have unfortunately either been killed or escaped. The team lead was sadly killed in the initial chaos.

## Options (1)

1. This project was a failure...

## Option 1 of 1: This project was a failure...

Button text key: `STH_vidiian_mechanics.107.a`

### Effects

- Remove country flag *"phageCureResearchInProgress"*
- **Target "vidiianOrganHarvesting organ storage pop planet":**
  - +25 Add Planet Devastation
- **Target "vidiianOrganHarvesting organ storage pop":**
  - Kill Single Pop: **yes**

## Triggered By (1)

Events that fire this event:

- [Scientists have arrived...](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.106.md) (`STH_vidiian_mechanics.106`) - via option 1 "Hopefully everything will go well..."

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 17.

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
- depth 17: [The test subjects have escaped!](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.107.md) (`STH_vidiian_mechanics.107`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
