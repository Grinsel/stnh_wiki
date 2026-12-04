# STH_borg.2001

- **Type:** Event
- **ID:** `STH_borg.2001`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.2001](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.2001)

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

- Is an Assimilator empire
- Is Borg Empire: **yes**
- Sth Mirror Maps: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
    - **None of these:**
      - Has trait **The Borg Queen**
      - Has trait **The Borg Queen II**
      - Has trait **The Borg Queen III**
  - Change Leader Portrait: Borg Queen
  - **If the following is true:**
    - **Not:** Has trait **Assimilated**
  - **Then do:**
    - Gain trait: **Assimilated**
  - Gain trait: **The Borg Queen**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
