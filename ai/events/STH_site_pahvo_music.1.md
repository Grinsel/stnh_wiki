# The Crystal Spire

- **Type:** Event
- **ID:** `STH_site_pahvo_music.1`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_pahvo_music.1](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_pahvo_music.1)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Crystal Spire (text key `STH_site_pahvo_music.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pahvo_planet` ([image](https://www.stnewhorizons.org/pictures/pahvo_planet.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

Upon arrival in orbit around Pahvo, sensors have picked up a large crystalline spire that appears to be harmonised with the planet in some manner, projecting a strange alien melody into the localised space and affecting scans.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Arrange an away team.

## Option 1 of 1: Arrange an away team.

Button text key: `STH_site_pahvo_music.1.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
