# bioship.1

- **Type:** Event
- **ID:** `bioship.1`
- **Listed in:** [Events > bioship](https://www.stnewhorizons.org/ai/events/groups/bioship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=bioship&selectedEvent=bioship.1](https://www.stnewhorizons.org/events.html?namespace=bioship&selectedEvent=bioship.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `bioship` (faction: generic, category: misc, 1 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `biogenesis_bioship_events.txt`

## Trigger Conditions

The event can only fire if:

- Ship flag *"is_confused"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Clear confusion
- Remove ship flag *"is_confused"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
