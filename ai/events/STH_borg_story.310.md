# Flight of the Raven

- **Type:** Event
- **ID:** `STH_borg_story.310`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.310](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.310)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Flight of the Raven (text key `STH_borg_story.310.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

My name is Dr Erin Hansen, my husband and I are eminent experts in exobiology and synthetic/cybernetic life, and we've been investigating reports over the years of Borg activity on the fringes of the quadrant. Reports dating back as far as the first NX-Class Enterprise and tales from El-Aurian refugees and we are prepared to own and manage the project, all we require is a science vessel and the blessing of the science council.

## Description variant 2 of 2

Hello my name is Dr Erin Hansen, my husband and I are eminent experts in exobiology and synthetic/cybernetic life, and we've been investigating reports over the years of mysterious ships and lifeforms at the edge of our space. Reports dating back as far as the first NX-Class Enterprise and tales from El-Aurian refugees and we are prepared to own and manage the project, all we require is a science vessel and the blessing of the science council.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **For any owned leader where:**
  - Leader flag *"erinhansen"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"erinhansen"* is set
  - Remember this globally as target *"erinhansen"*
- **Random Controlled Planet:**
  - **Where:**
    - Is not a colony
  - Set planet flag *"raven_destination_1"*
  - Remember this as target *"raven_destination_1"*
- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this as target *"raven_spawn_location"*

## Options (3)

1. Who are you looking to find?
2. You shall have a ship.
3. We reject the mission.

## Option 1 of 3: Who are you looking to find?

Button text key: `STH_borg_story.310.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We know these beings are out there, but we know so little about them. We aim to shed light on this illusive species.

## Option 2 of 3: You shall have a ship.

Button text key: `STH_borg_story.310.b`

### Effects

- **Enable special project:**
  - Name: Investigate Cybernetic Lifeforms
  - Location: Event Target:Raven Destination 1
- **Create a new fleet:**
  - **Settings:**
  - Name: USS Raven
  - **Effect:**
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: Target "united federation of planets"
    - **Create a new ship:**
      - Name: USS Raven NAR-32450
      - Random Existing Design: Civilian Transporter
      - Graphical Culture: Hero Ships 01
      - Prefix: **yes**
    - **Set Location:**
      - **Target:** event_target:raven_spawn_location
      - +5 Distance
      - +100 Angle
    - Assign leader: Target "erinhansen"

## Option 3 of 3: We reject the mission.

Button text key: `STH_borg_story.310.c`

## Triggered By (1)

Events that fire this event:

- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.216.md) (`STH_science.216`) - via option 1 "Welcome Doctor."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 11: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.216.md) (`STH_science.216`)
- depth 12: [Flight of the Raven](https://www.stnewhorizons.org/ai/events/STH_borg_story.310.md) (`STH_borg_story.310`) <- **this event**

## Flags set by this event

`raven_destination_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
