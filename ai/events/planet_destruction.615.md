# \[outraged_FE.GetName\]

- **Type:** Event
- **ID:** `planet_destruction.615`
- **Listed in:** [Events > planet_destruction](https://www.stnewhorizons.org/ai/events/groups/planet-destruction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=planet_destruction&selectedEvent=planet_destruction.615](https://www.stnewhorizons.org/events.html?namespace=planet_destruction&selectedEvent=planet_destruction.615)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `planet_destruction` (faction: generic, category: colony, 2 events)
- **Title:** \[outraged_FE.GetName\] (text key `planet_destruction.610.name`)
- **Triggered only:** No (can fire on its own when its trigger conditions are met)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:outraged_FE.capital_scope`
- **Based on event:** [\[outraged_FE.GetName\]](https://www.stnewhorizons.org/ai/events/planet_destruction.610.md) (`planet_destruction.610`) (inherits its definition)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `planet_destruction_events.txt`

## Description

\[From.GetName\] was a holy world.

You do not know the true extent of your sin.

Not yet.

## Options (1)

1. \[From.GetName\] is better this way.

## Option 1 of 1: \[From.GetName\] is better this way.

Button text key: `planet_destruction.615.A`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "outraged FE":**
    - Set country flag *"holy_world_killed"*
    - Trigger event [fallen_empires_awakening.1](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.1.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
