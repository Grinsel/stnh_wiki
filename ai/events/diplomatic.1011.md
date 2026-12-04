# Fleet Maneuvers: Collisions

- **Type:** Event
- **ID:** `diplomatic.1011`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1011](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Fleet Maneuvers: Collisions (text key `diplomatic.1011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_large_fleet` ([image](https://www.stnewhorizons.org/pictures/large_fleet.webp))
- **Source file:** `diplomatic_events_2.txt`

## Description

The complex maneuvers devised by Commander \[exercise_admiral.GetName\] have resulted in several minor collisions during the naval drills currently being held in the \[exercise_system.GetName\] system. Crew casualties were minimal and none of the involved ships suffered critical damage, but they will require some yard work upon the conclusion of the exercise.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - The orbited body exists
    - The leader exists
    - **The orbited body:**
      - Is the same as Target "exercise location"
  - Set ship flag *"exercise_collision_1"*
  - +82 Reduce Hp Percent
- **Pick a random owned ship:**
  - **Where:**
    - The orbited body exists
    - The leader exists
    - **The orbited body:**
      - Is the same as Target "exercise location"
    - **Not:** Ship flag *"exercise_collision_1"* is set
  - Set ship flag *"exercise_collision_2"*
  - +77 Reduce Hp Percent
- **Pick a random owned ship:**
  - **Where:**
    - The orbited body exists
    - The leader exists
    - **The orbited body:**
      - Is the same as Target "exercise location"
    - **None of these:**
      - Ship flag *"exercise_collision_1"* is set
      - Ship flag *"exercise_collision_2"* is set
  - Set ship flag *"exercise_collision_3"*
  - +68 Reduce Hp Percent
- **Pick a random owned ship:**
  - **Where:**
    - The orbited body exists
    - The leader exists
    - **The orbited body:**
      - Is the same as Target "exercise location"
    - **None of these:**
      - Ship flag *"exercise_collision_1"* is set
      - Ship flag *"exercise_collision_2"* is set
      - Ship flag *"exercise_collision_3"* is set
  - Set ship flag *"exercise_collision_4"*
  - +65 Reduce Hp Percent
- **Pick a random owned ship:**
  - **Where:**
    - The orbited body exists
    - The leader exists
    - **The orbited body:**
      - Is the same as Target "exercise location"
    - **None of these:**
      - Ship flag *"exercise_collision_1"* is set
      - Ship flag *"exercise_collision_2"* is set
      - Ship flag *"exercise_collision_3"* is set
      - Ship flag *"exercise_collision_4"* is set
  - Set ship flag *"exercise_collision_5"*
  - +55 Reduce Hp Percent
- **Pick a random owned ship:**
  - **Where:**
    - The orbited body exists
    - The leader exists
    - **The orbited body:**
      - Is the same as Target "exercise location"
    - **None of these:**
      - Ship flag *"exercise_collision_1"* is set
      - Ship flag *"exercise_collision_2"* is set
      - Ship flag *"exercise_collision_3"* is set
      - Ship flag *"exercise_collision_4"* is set
      - Ship flag *"exercise_collision_5"* is set
  - +69 Reduce Hp Percent

## Options (1)

1. At least no ships were lost.

## Option 1 of 1: At least no ships were lost.

Button text key: `diplomatic.1011.a`

**Tooltip:** *Several of our ships have sustained damage from collisions.* (key `exercise_collision_tooltip`)

## Triggered By (1)

Events that fire this event:

- [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md)
- depth 1: [Fleet Maneuvers: Collisions](https://www.stnewhorizons.org/ai/events/diplomatic.1011.md) (`diplomatic.1011`) <- **this event**
- depth 1: [Fleet Maneuvers: Ships Lost](https://www.stnewhorizons.org/ai/events/diplomatic.1012.md) (`diplomatic.1012`)
- depth 1: [Fleet Maneuvers: Promising Officer](https://www.stnewhorizons.org/ai/events/diplomatic.1013.md) (`diplomatic.1013`)
- depth 1: [Fleet Maneuvers: Public Interest](https://www.stnewhorizons.org/ai/events/diplomatic.1014.md) (`diplomatic.1014`)
- depth 1: [Intelligence on \[From.Owner.GetSpeciesName\] Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1020.md) (`diplomatic.1020`)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1021.md) (`diplomatic.1021`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1022.md) (`diplomatic.1022`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1023.md) (`diplomatic.1023`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1024.md) (`diplomatic.1024`)

## Flags set by this event

`exercise_collision_1`, `exercise_collision_2`, `exercise_collision_3`, `exercise_collision_4`, `exercise_collision_5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
