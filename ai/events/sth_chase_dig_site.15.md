# The Chase

- **Type:** Event
- **ID:** `sth_chase_dig_site.15`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.15](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.15)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Chase (text key `sth_chase_dig_site.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

\[Root.Leader.GetName\] has managed to activate the final beacon within the facility, which points to a region of space not containing a planet.

Whilst many in the crew feel despondent, \[Root.Leader.GetName\] has determined that due to the ancient age of the facility that perhaps the facility was not mistaken - and instead the face of the galaxy has changed in the meantime. Beaming back up from the surface, the data is transmitted to the astrometrics department to uncover the next location.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Transmit data.

## Option 1 of 1: Transmit data.

Button text key: `sth_chase_dig_site.15.a`

### Effects

- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research
  - Trigger event [sth_chase_dig_site.16](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.16.md) after 7 days

### Triggers events

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.16.md) (`sth_chase_dig_site.16`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggers (1)

Events this event fires:

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.16.md) (`sth_chase_dig_site.16`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.15.md) (`sth_chase_dig_site.15`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.15.md) (`sth_chase_dig_site.15`) <- **this event**
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.16.md) (`sth_chase_dig_site.16`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
