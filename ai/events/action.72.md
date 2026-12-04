# Synth Leader Out of Commission

- **Type:** Event
- **ID:** `action.72`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.72](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.72)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Synth Leader Out of Commission (text key `action.72.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `capital_scope`
- **Picture:** `GFX_evt_news_room` ([image](https://www.stnewhorizons.org/pictures/news_room.webp))
- **Source file:** `on_action_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

In a bitterly ironic twist, Scientist \[malfunctioning_leader.GetName\] - notorious for \[malfunctioning_leader.GetHisHer\] meticulous care of laboratory equipment - has suffered a critical malfunction following a prolonged lack of personal maintenance.

## Description variant 2 of 2

Scientist \[malfunctioning_leader.GetName\] has suffered a critical malfunction after prolonged exposure to a highly radioactive geological sample, due to a faulty internal radiation meter.

## Trigger Conditions

The event can only fire if:

- **For any owned leader where:**
  - **Not:** Leader flag *"leader_death_events_blocked"* is set
  - Is Councilor Type: Head of Research
  - Is not the ruler
  - Is Mechanical Species: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - **Not:** Leader flag *"leader_death_events_blocked"* is set
    - Leader Class: Scientist
    - Is Councilor: **yes**
    - Is not the ruler
    - Is Mechanical Species: **yes**
  - Remember this as target *"malfunctioning_leader"*
  - **Kill leader:**
    - Show Notification: **no**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
