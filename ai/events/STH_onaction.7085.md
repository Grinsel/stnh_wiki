# STH_onaction.7085

- **Type:** Event
- **ID:** `STH_onaction.7085`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7085](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7085)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - Has active modifier **Specialist Subject Starbase Capacity (+1)**
  - Has active modifier **Specialist Subject Starbase Capacity (+2)**
  - Has active modifier **Specialist Subject Starbase Capacity (+4)**
  - Has active modifier **Specialist Subject Starbase Capacity (+8)**
  - Has active modifier **Specialist Subject Starbase Capacity (+16)**
  - Has active modifier **Specialist Subject Starbase Capacity (+32)**
  - Has active modifier **Specialist Subject Starbase Capacity (+64)**
  - Has active modifier **Specialist Subject Starbase Capacity (+128)**
  - Has active modifier **Specialist Subject Starbase Capacity (+256)**
  - Has active modifier **Specialist Subject Starbase Capacity (+512)**
  - **For any subject where:**
    - **Any one of:**
      - **Is Specialist Subject Type:**
        - Type: Great House
      - **Is Specialist Subject Type:**
        - Type: Romulan Vassal

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Recalculate Specialist Ship Build Starbase Capacity Bonus: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
