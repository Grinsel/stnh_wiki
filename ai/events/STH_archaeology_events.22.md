# \[Leader.GetName\] killed

- **Type:** Event
- **ID:** `STH_archaeology_events.22`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.22](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.22)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** \[Leader.GetName\] killed (text key `STH_archaeology_events.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_orb_of_emissary_1` ([image](https://www.stnewhorizons.org/pictures/orb_of_emissary_1.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

All of a sudden \[Leader.GetName\] collapses to the ground, uttering a single message, that they have failed the prophets before closing their eyes and passing away. Whatever has happened will remain a mystery between \[Leader.GetName\] and the Celestial Beings.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_archaeology_events.5.a`

### Effects

- **Kill leader:**
  - Show Notification: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
