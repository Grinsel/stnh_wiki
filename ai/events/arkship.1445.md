# arkship.1445

- **Type:** Event
- **ID:** `arkship.1445`
- **Listed in:** [Events > arkship](https://www.stnewhorizons.org/ai/events/groups/arkship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.1445](https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.1445)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `arkship` (faction: generic, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_arkship_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Arkship Fleet: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Return From Mia: This

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_went_mia`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
