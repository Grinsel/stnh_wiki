# Pahvan Parley

- **Type:** Event
- **ID:** `STH_site_pahvo_music.4`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_pahvo_music.4](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_pahvo_music.4)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Pahvan Parley (text key `STH_site_pahvo_music.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pahvo_planet` ([image](https://www.stnewhorizons.org/pictures/pahvo_planet.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

\[Leader.GetName\] utilises the crew member as a conduit to talk to the blue energy, which turns out to be the native life on the planet. The Pahvans, as they wish to be known, only wish to share themselves and the harmony of their world with others not of their world.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Undertake negotiations.

## Option 1 of 1: Undertake negotiations.

Button text key: `STH_site_pahvo_music.4.a`

### Effects

- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
