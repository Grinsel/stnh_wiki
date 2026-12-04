# \[From.GetDigSiteOriginator\] Security Systems Activated

- **Type:** Event
- **ID:** `STH_archaeology_events.13`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.13](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.13)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** \[From.GetDigSiteOriginator\] Security Systems Activated (text key `STH_archaeology_events.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `STH_GFX_alien_facility` ([image](https://www.stnewhorizons.org/pictures/alien_facility.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has been injured investigating the \[From.GetDigSiteOriginator\] facility, after an internal security system was accidentally triggered.

Luckily the power cells connected to the security grid were already at reduced capacity, but the automated systems were still able to stun and severely wound the \[Root.Owner.GetCaptainTitle\] before they were fully drained.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_archaeology_events.13.a`

### Effects

- **The leader:**
  - **Add Timed Trait:**
    - Trait: Injured
    - `months = 6`
- **The source:**
  - +1 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
