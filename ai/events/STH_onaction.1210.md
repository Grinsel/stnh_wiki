# STH_onaction.1210

- **Type:** Event
- **ID:** `STH_onaction.1210`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1210](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1210)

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

- **For any owned planet where:**
  - Planet class is **Unicomplex Section** OR Planet class is **Subcomplex**
  - **Not:** Planet flag *"sth_borg_habitat_deposits_cleaned"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - Planet class is **Unicomplex Section** OR Planet class is **Subcomplex**
    - **Not:** Planet flag *"sth_borg_habitat_deposits_cleaned"* is set
  - Clear Deposits: **yes**
  - Set planet flag *"sth_borg_habitat_deposits_cleaned"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`sth_borg_habitat_deposits_cleaned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
