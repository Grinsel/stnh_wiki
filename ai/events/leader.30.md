# AI Assistants Removed

- **Type:** Event
- **ID:** `leader.30`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.30](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `leader` (faction: generic, category: misc, 20 events)
- **Title:** AI Assistants Removed (text key `leader.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_throne_room` ([image](https://www.stnewhorizons.org/pictures/throne_room.webp))
- **Source file:** `leader_events_1.txt`

## Description

As per our recent policy change outlawing artificial intelligence, any \[Root.GetAdj\] Scientists in possession of Sapient AI Assistants have been forced to relinquish them for recycling.

## Trigger Conditions

The event can only fire if:

- Last Changed Policy: Artificial Intelligence Policy
- Has policy: *"ai_outlawed"*
- **For any owned leader where:**
  - Has trait **Sapient AI Assistant**

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

### Effects

- **For every owned leader:**
  - **If the following is true:**
    - Has trait **Sapient AI Assistant**
  - **Then do:**
    - Lose trait: **Sapient AI Assistant**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_policy_changed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
