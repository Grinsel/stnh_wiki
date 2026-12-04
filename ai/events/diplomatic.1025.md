# Maneuvers Concluded

- **Type:** Event
- **ID:** `diplomatic.1025`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1025](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1025)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Maneuvers Concluded (text key `diplomatic.1025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_large_fleet` ([image](https://www.stnewhorizons.org/pictures/large_fleet.webp))
- **Source file:** `diplomatic_events_2.txt`

## Description

The fleet maneuvers conducted by the \[exercise_fleet.GetName\] in the \[exercise_system.GetName\] system have been concluded. Commander \[exercise_admiral.GetName\] reports that we have learned much from this exercise, in large part due to its immense scale. Despite any potential diplomatic repercussions, the military benefits, at least, have been substantial.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **For any owned fleet where:**
    - The orbited body exists
    - The leader exists
    - **The orbited body:**
      - Is the same as Target "exercise location"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned fleet:**
    - **Where:**
      - The orbited body exists
      - The leader exists
      - **The orbited body:**
        - Is the same as Target "exercise location"
    - **The leader:**
      - Remember this as target *"exercise_admiral"*
    - Remember this as target *"exercise_fleet"*
- **Target "exercise neighbor":**
  - Trigger event [diplomatic.1026](https://www.stnewhorizons.org/ai/events/diplomatic.1026.md) after 10 days (random delay up to 5 days)

## Options (1)

1. A job well done.

## Option 1 of 1: A job well done.

Button text key: `diplomatic.1025.a`

### Effects

- **The owner:**
  - Apply modifier **"Fleet Maneuvers"** for 3600 days

## Triggers (1)

Events this event fires:

- [\[From.Owner.GetSpeciesName\] Maneuvers Concluded](https://www.stnewhorizons.org/ai/events/diplomatic.1026.md) (`diplomatic.1026`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Maneuvers Concluded](https://www.stnewhorizons.org/ai/events/diplomatic.1025.md) (`diplomatic.1025`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Maneuvers Concluded](https://www.stnewhorizons.org/ai/events/diplomatic.1025.md) (`diplomatic.1025`) <- **this event**
- depth 1: [\[From.Owner.GetSpeciesName\] Maneuvers Concluded](https://www.stnewhorizons.org/ai/events/diplomatic.1026.md) (`diplomatic.1026`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
