# sth_borg_situation.0

- **Type:** Event
- **ID:** `sth_borg_situation.0`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.0](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Is an Assimilator empire
- **None of the following:**
  - **Any Situation:**
    - Is Situation Type: Assimilation Protocols
- **Any Owned Pop Group:**
  - **Not:** Has trait **Assimilated**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Start Situation:**
  - Type: Assimilation Protocols

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
