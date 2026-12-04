# STH_onaction.6050

- **Type:** Event
- **ID:** `STH_onaction.6050`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.6050](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.6050)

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

- **Not:** Has Active Tradition: Force of Will Traditions Finished
- **FromFrom:**
  - Ship class is **Military Ship**
  - **Count Controlled Ship:**
    - Count: more than 5

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Fleet Recently Destroyed"** for 180 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_victim`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
