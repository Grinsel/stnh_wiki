# \[From.GetDigSiteOriginator\] Artefacts

- **Type:** Event
- **ID:** `STH_archaeology_events.11`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.11](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.11)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** \[From.GetDigSiteOriginator\] Artefacts (text key `STH_archaeology_events.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `STH_GFX_alien_facility` ([image](https://www.stnewhorizons.org/pictures/alien_facility.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has been injured after the investigation of the \[From.GetDigSiteOriginator\] facility stumbled upon a cache of artefacts of unknown purpose.

The artefacts were recovered when a console was accidentally activated, triggering the rematerialisation sequence on what was revealed to be a transporter pad. \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] was knocked back by a modest explosion caused by the transporter-overlay of one of a \[From.GetDigSiteOriginator\] artefact and a portable generator from the \[Root.GetFleetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Continue the expedition.

## Option 1 of 1: Continue the expedition.

Button text key: `STH_archaeology_events.11.a`

### Effects

- **The owner:**
  - Small Artifacts Reward: **yes**
- **The leader:**
  - **Add Timed Trait:**
    - Trait: Injured
    - `months = 6`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
