# \[From.GetDigSiteOriginator\] Artefacts

- **Type:** Event
- **ID:** `STH_archaeology_events.10`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.10](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.10)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** \[From.GetDigSiteOriginator\] Artefacts (text key `STH_archaeology_events.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `STH_GFX_alien_facility` ([image](https://www.stnewhorizons.org/pictures/alien_facility.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

The investigation of the \[From.GetDigSiteOriginator\] facility has stumbled upon a cache of artefacts of unknown purpose.

The artefacts were recovered when a console was accidentally activated, triggering the rematerialisation sequence on what was revealed to be a transporter pad. \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] reports that the \[From.GetDigSiteOriginator\] builders of the facility must have possessed advanced transporter technology to enable them to preserve items in transporter stasis indefinitely without degradation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Continue the expedition.

## Option 1 of 1: Continue the expedition.

Button text key: `STH_archaeology_events.10.a`

### Effects

- **The owner:**
  - Small Artifacts Reward: **yes**
- **The source:**
  - +1 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
