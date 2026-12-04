# Prisoner of War

- **Type:** Event
- **ID:** `STH_components.2030`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2030](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Prisoner of War (text key `STH_components.2030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_captured_leader1` ([image](https://www.stnewhorizons.org/pictures/captured_leader_1.webp))
- **Source file:** `STH_component_events.txt`

## Description

\[from.GetName\] appear unwilling to negoiate for the return of our prisoner, \[fromfrom.GetName\] return, as such they will remain a prisoner of war, until their release can be agreed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Clone a leader:**
    - **Target:** fromfrom
    - **Effect:**
      - Remember this as target *"executed_commander_by"*
      - *@root = true*
- `event_target:executed_commander_by = true`
- **@Root:**
  - **Kill leader:**
    - Show Notification: **yes**

## Options (2)

1. Integrate them into our society.
2. Maintain their sentance.

## Option 1 of 2: Integrate them into our society.

Button text key: `STH_components.2030.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Influence
  - `value = 6`
  - `min = 40`
  - `max = 100`

## Option 2 of 2: Maintain their sentance.

Button text key: `STH_components.2030.b`

### Effects

- Gain 100 intel on The source

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
