# The Phage

- **Type:** Event
- **ID:** `STH_vidiian_mechanics.109`
- **Listed in:** [Events > STH_vidiian_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.109](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.109)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_mechanics` (faction: vidiian, category: misc, 8 events)
- **Title:** The Phage (text key `STH_vidiian_mechanics.109.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_vidiian_mechanics.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], the unthinkable has happened... we have successfully cured the Phage that has been plaguing our people for millennia! Our cure, synthesized from \[vidiianOrganHarvesting_organ_storage_pop.GetSpeciesName\] DNA, is 100% effective and ready for immediate distribution.

Look at me - I volunteered for the final test and there is not a shred of the virus in me!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"phageCureResearchInProgress"*
- Set global flag *"phageCure"*
- **Random Owned Pop Group:**
  - **Where:**
    - Has trait **The Phage**
  - **Modify Species:**
    - Species: This
    - Lose trait: **The Phage**
- **For every country:**
  - **For every owned leader:**
    - Lose trait: **The Phage**
  - **Every Pool Leader:**
    - Lose trait: **The Phage**

## Options (1)

1. The sacrifice of hundreds of thousands of \[vidiianOrganHarvesting_organ_storage_pop.GetSpeciesNamePlural\] will not be forgotten.

## Option 1 of 1: The sacrifice of hundreds of thousands of \[vidiianOrganHarvesting_organ_storage_pop.GetSpeciesNamePlural\] will not be forgotten.

Button text key: `STH_vidiian_mechanics.109.a`

### Effects

- **Response text:** We will transmit the details of the cure to all medical stations immediately.
- **Target "vidiianOrganHarvesting organ storage pop":**
  - Kill Single Pop: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_vidiian_story.6](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.6.md) after 90 days (random delay up to 30 days)
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - Is Borg Empire: **no**
      - **Not:** Is the same as The root scope
    - Trigger event [STH_vidiian_story.5](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.5.md) after 10 days (random delay up to 3 days)

### Triggers events

- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.5.md) (`STH_vidiian_story.5`)
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.6.md) (`STH_vidiian_story.6`)

## Triggered By (1)

Events that fire this event:

- [Scientists have arrived...](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.106.md) (`STH_vidiian_mechanics.106`) - via option 1 "Hopefully everything will go well..."

## Triggers (2)

Events this event fires:

- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.5.md) (`STH_vidiian_story.5`) - from option 1
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.6.md) (`STH_vidiian_story.6`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 15.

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
- depth 15: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.109.md) (`STH_vidiian_mechanics.109`) <- **this event**

## Flags set by this event

`phageCure`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
