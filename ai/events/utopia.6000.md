# utopia.6000

- **Type:** Event
- **ID:** `utopia.6000`
- **Listed in:** [Events > utopia](https://www.stnewhorizons.org/ai/events/groups/utopia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.6000](https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.6000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `utopia` (faction: generic, category: misc, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `utopia_on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- Has authority type **Hive Mind**
- **FROM:**
  - Is the ruler

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Gain trait: **\[owner.GetRulerTitle\]**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
