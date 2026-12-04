# Faulty Systems

- **Type:** Event
- **ID:** `STH_site_iconia_probe.3`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_iconia_probe.3](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_iconia_probe.3)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Faulty Systems (text key `STH_site_iconia_probe.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconianProbe` ([image](https://www.stnewhorizons.org/pictures/iconianProbe.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

The chief engineering officers reports that the \[Root.GetName\] is definitely infected with the same virus as what destroyed the other vessel in orbit of this planet, causing power fluctuations and system failures across the ship. Regular anti virus methods are now working against the virus, which returns every time.

The probe that transmitted the virus initially has been detected however in low orbit of the planet, whilst a low powered signal is linking the surface and the probe. The cure may be there...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. To the surface.

## Option 1 of 1: To the surface.

Button text key: `STH_site_iconia_probe.3.a`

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
