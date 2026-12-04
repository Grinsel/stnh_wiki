# Underground Complex

- **Type:** Event
- **ID:** `sth_iconian_dig_site.4`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_iconian_dig_site.4](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_iconian_dig_site.4)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Underground Complex (text key `sth_iconian_dig_site.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconianGateway` ([image](https://www.stnewhorizons.org/pictures/iconianGateway.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

\[Leader.GetName\] has reported in - the device has transported the away team deeper within a vast complex somewhere on \[From.Planet.GetName\]. From initial reports, the complex is extremely ancient but advanced, and may be Tkonian or Iconian in nature. Most of the equipment is decayed beyond repair, but some data is still recoverable and from what little data there is a story of what occurred here begins to take place.

A great calamity struck their ancient empire, and the population could no longer sustain themselves on this world.

With only limited support they used their gateway network to abandon the planet and sealed it under a large mountain - to prevent it falling into enemy hands.

The data indicates a small chamber somewhere towards the center of the complex.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Find a way to chamber.

## Option 1 of 1: Find a way to chamber.

Button text key: `sth_iconian_dig_site.4.a`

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
