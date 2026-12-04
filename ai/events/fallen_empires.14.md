# OK

- **Type:** Event
- **ID:** `fallen_empires.14`
- **Listed in:** [Events > fallen_empires](https://www.stnewhorizons.org/ai/events/groups/fallen-empires.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.14](https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fallen_empires` (faction: generic, category: misc, 12 events)
- **Title:** OK (text key `OK`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `fallen_empire_events.txt`

## Description

OK

## Trigger Conditions

The event can only fire if:

- Is Sth Fallen Empire: **yes**
- **Not:** Country flag *"fallen_empire_lost_war"* is set
- **For any country where:**
  - **Not:** Is the same as The root scope
  - **For any owned planet where:**
    - Is Original Owner: Root

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"fallen_empire_lost_war"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_ended`

## Flags set by this event

`fallen_empire_lost_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
