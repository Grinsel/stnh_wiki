# Career decision to be made

- **Type:** Event
- **ID:** `STH_science.216`
- **Listed in:** [Events > STH_science](https://www.stnewhorizons.org/ai/events/groups/sth-science.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.216](https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.216)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_science` (faction: generic, category: misc, 29 events)
- **Title:** Career decision to be made (text key `STH_hero_leader.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_naval_science_events.txt`

## Description

Great minds are said to be born and not made, either way the introduction of this new scientist into our fleet will bolster our advancement or exploration abilities.

## Options (1)

1. Welcome Doctor.

## Option 1 of 1: Welcome Doctor.

Button text key: `STH_science.210.a`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Erin Hansen
  - Gender: Female
  - +27 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Expertise: Biology
    - Trait: Scientist Synthetic
    - Trait: Scout
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"stengineer"*
    - Set leader flag *"erinhansen"*
    - Change Leader Portrait: CharErinHansen
    - Hero Recruit Message: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_borg_story.310](https://www.stnewhorizons.org/ai/events/STH_borg_story.310.md) after 90 days (random delay up to 10 days)

### Triggers events

- [Flight of the Raven](https://www.stnewhorizons.org/ai/events/STH_borg_story.310.md) (`STH_borg_story.310`)

### Flags set

`erinhansen`, `stengineer`

## Triggered By (1)

Events that fire this event:

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.200.md) (`STH_science.200`) - via option 6 "Transfer Erin Hansen."

## Triggers (1)

Events this event fires:

- [Flight of the Raven](https://www.stnewhorizons.org/ai/events/STH_borg_story.310.md) (`STH_borg_story.310`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`)
- depth 10: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.200.md) (`STH_science.200`)
- depth 11: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.216.md) (`STH_science.216`) <- **this event**

## Flags set by this event

`erinhansen`, `stengineer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
