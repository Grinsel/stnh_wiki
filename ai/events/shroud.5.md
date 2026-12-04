# shroud.5

- **Type:** Event
- **ID:** `shroud.5`
- **Listed in:** [Events > shroud](https://www.stnewhorizons.org/ai/events/groups/shroud.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5](https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `shroud` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `shroud_events.txt`

## Trigger Conditions

The event can only fire if:

- Ship flag *"is_terrified"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove ship flag *"is_terrified"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
