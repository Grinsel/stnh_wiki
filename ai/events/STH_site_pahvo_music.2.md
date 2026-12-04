# Rock Music

- **Type:** Event
- **ID:** `STH_site_pahvo_music.2`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_pahvo_music.2](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_pahvo_music.2)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Rock Music (text key `STH_site_pahvo_music.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pahvo_planet` ([image](https://www.stnewhorizons.org/pictures/pahvo_planet.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

Transportation to the surface is unusually difficult due to the effects of the crystal transmitter, and as such the away team from the \[Root.GetName\] have beamed into a clearing thirty kilometers away from the main spire.

Initial scans show that it is not just the spire that vibrates with a unique tone but every rock, every tree and every blade of grass - a truly remarkable discovery. A brief shout from one of the away team causes \[Leader.GetName\] to shift their focus - a strange blue energy is coalescing around a team member.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Investigate blue energy.

## Option 1 of 1: Investigate blue energy.

Button text key: `STH_site_pahvo_music.2.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
