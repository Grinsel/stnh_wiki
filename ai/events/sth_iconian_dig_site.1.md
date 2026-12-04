# Collapsed Rocks

- **Type:** Event
- **ID:** `sth_iconian_dig_site.1`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_iconian_dig_site.1](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_iconian_dig_site.1)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Collapsed Rocks (text key `sth_iconian_dig_site.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

\[Leader.GetName\] and their away team have reported that they are following the signals deep into the mountains on \[From.Planet.GetName\].

Nearing natural crevices and shafts, \[Leader.GetSheHe\] has discovered some bodies believed to be scavengers lying here half crushed by falling rocks. The bodies are of unknown species, but have been here for some years. A small functioning scanner on one of the bodies indicates a mysterious but weak energy signature coming from a cave entrance nearby.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Find the Entranceway.

## Option 1 of 1: Find the Entranceway.

Button text key: `sth_iconian_dig_site.1.a`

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
