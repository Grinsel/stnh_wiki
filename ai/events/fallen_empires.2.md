# \[From.GetName\] assassinate \[Root.GetRulerTitle\]!

- **Type:** Event
- **ID:** `fallen_empires.2`
- **Listed in:** [Events > fallen_empires](https://www.stnewhorizons.org/ai/events/groups/fallen-empires.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.2](https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fallen_empires` (faction: generic, category: misc, 12 events)
- **Title:** \[From.GetName\] assassinate \[Root.GetRulerTitle\]! (text key `fallen_empires.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_fallen_empire` ([image](https://www.stnewhorizons.org/pictures/fallen_empire.webp))
- **Source file:** `fallen_empire_events.txt`

## Description

As if to punish us for not only warring with the Stagnant Ascendancy of the \[From.GetName\] but for then accepting defeat, \[From.GetAdj\] agents appeared by \[Root.GetRulerTitle\] \[rulername.GetName\]'s side after the peace negotiations concluded.

They dispatched our \[Root.GetRulerTitle\] with unseen weaponry and practiced brutality before melting away as if they were never there.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Is a Fallen Empire
  - **Not:** Has authority type **Machine Intelligence**
- **Not:** Has **Gestalt Consciousness** ethic

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ruler:**
  - Remember this as target *"rulername"*
  - **Kill leader:**
    - Ruler: **yes**
    - Show Notification: **no**

## Options (1)

1. We are defeated and humiliated, but will rise again.

## Option 1 of 1: We are defeated and humiliated, but will rise again.

Button text key: `fallen_empires.2.a`

**Tooltip:** *\[Root.GetRulerTitle\] \[rulername.GetName\] dies.* (key `fallen_empires.2.a.tooltip`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_lost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
