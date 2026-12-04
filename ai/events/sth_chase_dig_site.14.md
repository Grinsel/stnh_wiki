# The Chase

- **Type:** Event
- **ID:** `sth_chase_dig_site.14`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.14](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.14)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Chase (text key `sth_chase_dig_site.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

\[Root.Leader.GetName\] has located a large genetic store room, which when scanned mark up new flags. It appears that different humanoid genomes were constructed within this chamber, some designed for harsh climates, some designed for watery domains. Some designs appear more viable than others, and many seem to bear a partial match to existing species within the galaxy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Study closer.

## Option 1 of 1: Study closer.

Button text key: `sth_chase_dig_site.14.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
  - Medium Fixed Artifacts Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
