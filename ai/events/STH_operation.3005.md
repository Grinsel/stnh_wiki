# STH_operation.3005

- **Type:** Event
- **ID:** `STH_operation.3005`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.3005](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.3005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_operation_events.txt`

## Trigger Conditions

The event can only fire if:

- **FromFrom:**
  - Has active modifier **Compromised Planetary Defences**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - Remove modifier **"Compromised Planetary Defences"**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
