# action.505

- **Type:** Event
- **ID:** `action.505`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.505](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.505)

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

- Country type is **Fail text**
- Has authority type **Imperial**
- ruler exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ruler:**
  - **If the following is true:**
    - **Not:** Has trait **\[triggered_imperial_name\]**
  - **Then do:**
    - Gain trait: **\[triggered_imperial_name\]**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_post_government_changed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
