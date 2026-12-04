# action.8

- **Type:** Event
- **ID:** `action.8`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.8](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **FROM:**
  - Is a normal country
- **Not:** Has communications with The source
- Is Hostile: From

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications: From
- **The source's source:**
  - Conquer: Root
  - Transfer control to: The root scope

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_attackers_win`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
