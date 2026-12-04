# The Blues

- **Type:** Event
- **ID:** `STH_site_pahvo_music.3`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_pahvo_music.3](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_pahvo_music.3)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Blues (text key `STH_site_pahvo_music.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pahvo_planet` ([image](https://www.stnewhorizons.org/pictures/pahvo_planet.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

The blue energy coalesces through and around one member of the away team from the \[Root.GetName\], suggesting an alien presence. All attempts to communicate fail, but every member of the away team and \[Leader.GetName\] feels convinced it is not hostile. Eventually the crew member who was compromised begins to understand the music.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Study compromised member.

## Option 1 of 1: Study compromised member.

Button text key: `STH_site_pahvo_music.3.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
