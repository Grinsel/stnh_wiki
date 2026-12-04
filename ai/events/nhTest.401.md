# nhTest.401

- **Type:** Event
- **ID:** `nhTest.401`
- **Listed in:** [Events > nhTest](https://www.stnewhorizons.org/ai/events/groups/nhtest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.401](https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.401)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nhTest` (faction: generic, category: misc, 28 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_test_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "\[This.GetName\] Invade Fail On \[GetDate\]: \[From.GetName\] - \[FromFrom.GetName\]"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_attackers_lose`
- `on_colony_defenders_lose`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
