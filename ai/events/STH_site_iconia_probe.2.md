# Log Jammed

- **Type:** Event
- **ID:** `STH_site_iconia_probe.2`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_iconia_probe.2](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_iconia_probe.2)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Log Jammed (text key `STH_site_iconia_probe.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconianProbe` ([image](https://www.stnewhorizons.org/pictures/iconianProbe.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

Investigation of the logs shows a complex computer virus was transmitted from a nearby probe which wreaked havoc amongst the systems of the vessel.

Initial reports from the now doomed vessel report that they believe this world to be the capital planet of the ancient Iconian civilisation, and may contain valuable technology or artifacts from the past.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. A thorough investigation is required.

## Option 1 of 1: A thorough investigation is required.

Button text key: `STH_site_iconia_probe.2.a`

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
