# fircon.16

- **Type:** Event
- **ID:** `fircon.16`
- **Listed in:** [Events > fircon](https://www.stnewhorizons.org/ai/events/groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.16](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.16)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Has researched **Predatory Tactics**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove modifier **"Predatory Tactics"**
- Remove modifier **"Predatory Tactics"**
- Remove modifier **"Predatory Tactics"**
- Remove modifier **"Predatory Tactics"**
- Remove modifier **"Predatory Tactics"**
- Remove modifier **"Predatory Tactics"**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_cloaking_deactivated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
