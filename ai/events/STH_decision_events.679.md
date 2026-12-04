# STH_decision_events.679

- **Type:** Event
- **ID:** `STH_decision_events.679`
- **Listed in:** [Events > STH_decision_events](https://www.stnewhorizons.org/ai/events/groups/sth-decision-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_decision_events&selectedEvent=STH_decision_events.679](https://www.stnewhorizons.org/events.html?namespace=STH_decision_events&selectedEvent=STH_decision_events.679)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_decision_events` (faction: generic, category: misc, 4 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_decision_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **For any owned planet where:**
  - Has Carrier Flag: Planet Decision Supply In Progress OR Has Carrier Flag: Planet Decision Medical In Progress OR Has Carrier Flag: Planet Decision Science In Progress

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - Has Carrier Flag: Planet Decision Supply In Progress
    - **Not:** Has active modifier **Starship Resupply Mission**
  - Stnh Clear Planetary Supply Project: **yes**
- **For every owned planet:**
  - **Where:**
    - Has Carrier Flag: Planet Decision Medical In Progress
    - **Not:** Has active modifier **Starship Medical Operation**
    - **The owner:**
      - **Not:** Has Special Project: Medical Operation
      - **Not:** Has Special Project: Medical Operation
      - **Not:** Has Special Project: Medical Operation
      - **Not:** Has Special Project: Medical Operation
  - **Carrier Event:**
    - Id: STH Decision Events.659
- **For every owned planet:**
  - **Where:**
    - Has Carrier Flag: Planet Decision Science In Progress
    - **Not:** Has active modifier **Assisted Research**
    - **The owner:**
      - **Not:** Has Special Project: Assist Research
  - **Carrier Event:**
    - Id: STH Decision Events.660

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
