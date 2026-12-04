# STH_borg.2000

- **Type:** Event
- **ID:** `STH_borg.2000`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.2000](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Sth Mirror Maps: **no**
- Is an Assimilator empire
- Is Borg Empire: **yes**
- FROM exists
- **FROM:**
  - Is the ruler

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Kill leader:**
  - Show Notification: **no**
- **If the following is true:**
  - Sth Mirror Maps: **no**
- **Then do:**
  - **Create a new leader:**
    - Name: The Borg Queen
    - Species: Owner Species
    - Class: Random Ruler
    - Skill:
    - **Effect:**
      - Change Leader Portrait: Borg Queen
  - **The newly created leader:**
    - Set Gender: Female
    - Gain trait: **Assimilated**
    - Gain trait: **The Borg Queen**
- **If the following is true:**
  - Sth Mirror Maps: **yes**
- **Then do:**
  - **Create a new leader:**
    - Name: The Borg King
    - Species: Owner Species
    - Class: Random Ruler
    - Skill:
    - **Effect:**
      - Change Leader Portrait: CharBorgKing
  - **The newly created leader:**
    - Set Gender: Male
    - Gain trait: **Assimilated**
    - Gain trait: **The Borg King**
- Assign leader: last_created_leader

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
