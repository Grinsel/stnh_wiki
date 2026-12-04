# The Phage

- **Type:** Event
- **ID:** `STH_vidiian_mechanics.105`
- **Listed in:** [Events > STH_vidiian_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.105](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_mechanics` (faction: vidiian, category: misc, 8 events)
- **Title:** The Phage (text key `STH_vidiian_mechanics.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_vidiian_mechanics.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am the foremost molecular biologist on \[Root.Capital.GetName\]. I appreciate you must receive a number of communications like this, but my team and I believe we have discovered one of the more promising avenues to defeat the Phage so far.

While some may balk at the idea, wa have a number of fine \[vidiianOrganHarvesting_organ_storage_pop.GetSpeciesName\] specimens on \[vidiianOrganHarvesting_organ_storage_pop_planet.GetName\] that possess intriguing genetic markers. With your permission, we will dissect them in the hopes of finding a cure.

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

- Set country flag *"phageCureResearchInProgress"*

## Options (2)

1. No price is too high to cure the Phage.
2. I will not let you dissect hundreds of thousands of \[vidiianOrganHarvesting_organ_storage_pop.GetSpeciesNamePlural\]!

## Option 1 of 2: No price is too high to cure the Phage.

Button text key: `STH_vidiian_mechanics.105.a`

### Effects

- **Response text:** Thank you - we will depart at once for \[vidiianOrganHarvesting_organ_storage_pop_planet.GetName\].
- ***Behind the scenes:***
  - Set variable *"phageCureAttempts"* = 1
  - **Target "vidiianOrganHarvesting organ storage pop":**
    - Apply modifier **"Research Subject"** for -1 days
  - Trigger event [STH_vidiian_mechanics.106](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.106.md) after 31 days (random delay up to 31 days)

### Triggers events

- [Scientists have arrived...](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.106.md) (`STH_vidiian_mechanics.106`)

## Option 2 of 2: I will not let you dissect hundreds of thousands of \[vidiianOrganHarvesting_organ_storage_pop.GetSpeciesNamePlural\]!

Button text key: `STH_vidiian_mechanics.105.b`

### Effects

- **Response text:** I knew you were too squeamish! How can we hope for a future for our race if cannot cure ourselves of this Phage!?
- ***Behind the scenes:***
  - Remove country flag *"phageCureResearchInProgress"*

## Triggered By (1)

Events that fire this event:

- [`STH_vidiian_mechanics.104`](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.104.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Scientists have arrived...](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.106.md) (`STH_vidiian_mechanics.106`) - from option 1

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
- depth 17: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.105.md) (`STH_vidiian_mechanics.105`) <- **this event**

## Flags set by this event

`phageCureResearchInProgress`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
