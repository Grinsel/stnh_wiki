# Beachhead

- **Type:** Event
- **ID:** `sth_military_complex_dig_site.1`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_military_complex_dig_site.1](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_military_complex_dig_site.1)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Beachhead (text key `sth_military_complex_dig_site.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

\[Leader.GetName\] has reported a figure appeared before them upon approaching the facility on \[From.Planet.GetName\], citing 'Who meets the challenge?' before swirling away into dust, as hordes of drones begin to pour out of the large stronghold facility on the planet.

Beaming down reinforcements, \[Leader.GetSheHe\] has discovered that the fire is coming from autonomous drones which are being produced within the facility. \[Leader.GetName\] has a choice on which tactics they'd prefer to pursue.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (2)

1. Assault the Facility.
2. Find another way inside.

## Option 1 of 2: Assault the Facility.

Button text key: `sth_military_complex_dig_site.1.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research

## Option 2 of 2: Find another way inside.

Button text key: `sth_military_complex_dig_site.1.b`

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
