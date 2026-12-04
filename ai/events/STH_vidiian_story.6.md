# The Phage

- **Type:** Event
- **ID:** `STH_vidiian_story.6`
- **Listed in:** [Events > STH_vidiian_story](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.6](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_story` (faction: vidiian, category: story, 12 events)
- **Title:** The Phage (text key `STH_vidiian_story.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_thePhageProject2` ([image](https://www.stnewhorizons.org/pictures/thePhageProject2.webp))
- **Source file:** `STH_vidiian_story_events.txt`

## Description

For millennia the Phage has ravaged the \[Root.GetName\], halting \[Root.GetSpeciesAdj\] cultural development in order to preserve the species and find a cure.

Now a cure has been found, the \[Root.GetSpeciesAdj\] people have a choice to make. To return to the outgoing, peaceful society from before the Phage and eliminate the last vestiges of its impact on \[Root.GetSpeciesAdj\] society, or else embrace changes that made the \[Root.GetName\] strong enough to survive a millennia of disease.

Regardless of the outcome, \[Root.GetRulerTitle\] \[Root.GetRulerName\] has decided to stand down from \[leader.GetHerHis\] post, arguing that the \[Root.GetSpeciesAdj\] people deserve new leadership for a new, post-Phage world.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Remember this as target *"leader"*

## Options (4)

1. Return to the old ways.
2. Celebrate the peace we've earned.
3. Pay respect to the aliens we've harmed.
4. Embrace what we had to become.

## Option 1 of 4: Return to the old ways.

Button text key: `STH_vidiian_story.6.a`

### Effects

- Shift Ethic: Pacifist
- Shift Ethic: Xenophile

## Option 2 of 4: Celebrate the peace we've earned.

Button text key: `STH_vidiian_story.6.b`

### Effects

- Shift Ethic: Pacifist

## Option 3 of 4: Pay respect to the aliens we've harmed.

Button text key: `STH_vidiian_story.6.c`

### Effects

- Shift Ethic: Xenophile

## Option 4 of 4: Embrace what we had to become.

Button text key: `STH_vidiian_story.6.d`

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Unassign leader

## Triggered By (3)

Events that fire this event:

- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.109.md) (`STH_vidiian_mechanics.109`) - via option 1 "The sacrifice of hundreds of thousands of \[vidiianOrganHarvesting_organ_storage_pop.GetSpeciesNamePlural\] will not be forgotten."
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.4.md) (`STH_vidiian_story.4`) - via option 1 "This is a momentous day!"
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.12.md) (`STH_vidiian_story.12`) - via option 1 "This is a momentous day!"

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 14.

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
- depth 14: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.6.md) (`STH_vidiian_story.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
