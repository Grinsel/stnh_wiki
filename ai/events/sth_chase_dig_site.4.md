# The Chase

- **Type:** Event
- **ID:** `sth_chase_dig_site.4`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.4](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.4)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Chase (text key `sth_chase_dig_site.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

\[Root.Leader.GetName\] manages to power up the device, which suddenly activates and scans the entire room and the beings within it. Once done, a heavily fragmented holographic message begins to play briefly showcasing a strange humanoid being, before the device sputters and dies. \[Root.Leader.GetName\] notices that the already recovered data has been scanned and markers have been placed within the data, marking it as part of a smaller puzzle.

As that happens, the \[Root.GetName\] contacts \[Root.Leader.GetName\] and reports that warp signatures have been detected and are inbound to this location.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Beam up.

## Option 1 of 1: Beam up.

Button text key: `sth_chase_dig_site.4.a`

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
