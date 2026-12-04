# Synth Leader Out of Commission

- **Type:** Event
- **ID:** `action.71`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.71](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.71)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Synth Leader Out of Commission (text key `action.71.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:malfunctioning_leader_fleet`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `on_action_events.txt`

## Description

The crew of the \[malfunctioning_leader_fleet.GetName\] reports that Science Officer \[malfunctioning_leader.GetName\] has suffered a critical malfunction, rendering \[malfunctioning_leader.GetHimHer\] permanently inoperable.

## Trigger Conditions

The event can only fire if:

- **For any owned leader where:**
  - **Not:** Leader flag *"leader_death_events_blocked"* is set
  - Leader Class: Scientist
  - The fleet exists
  - Is Mechanical Species: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - **Not:** Leader flag *"leader_death_events_blocked"* is set
    - Leader Class: Scientist
    - The fleet exists
    - Is Mechanical Species: **yes**
  - Remember this as target *"malfunctioning_leader"*
  - **The fleet:**
    - Remember this as target *"malfunctioning_leader_fleet"*
  - **Kill leader:**
    - Show Notification: **no**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
