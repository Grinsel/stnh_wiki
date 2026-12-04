# Into the Facility

- **Type:** Event
- **ID:** `sth_military_complex_dig_site.2`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_military_complex_dig_site.2](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_military_complex_dig_site.2)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Into the Facility (text key `sth_military_complex_dig_site.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

\[Leader.GetName\] has reported their team has breached the facility on \[From.Planet.GetName\].

The autonomous drones continue to put up a substantial defense and are delaying the advance into the facility. The facility is heavily armoured and protected from orbital bombardment. The technology within appears to be powered by an unknown power source stored somewhere deeper inside, which is producing these defenses. \[Leader.GetName\] has a choice on how to proceed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (2)

1. Study technology to disable drones and advance.
2. Continue assault.

## Option 1 of 2: Study technology to disable drones and advance.

Button text key: `sth_military_complex_dig_site.2.a`

### Effects

- **The owner:**
  - Medium Fixed Artifacts Reward: **yes**

## Option 2 of 2: Continue assault.

Button text key: `sth_military_complex_dig_site.2.b`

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
