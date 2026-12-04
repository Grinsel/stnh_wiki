# Anomalous Moon

- **Type:** Event
- **ID:** `STH_borg_anomaly.2`
- **Listed in:** [Events > STH_borg_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-borg-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_anomaly&selectedEvent=STH_borg_anomaly.2](https://www.stnewhorizons.org/events.html?namespace=STH_borg_anomaly&selectedEvent=STH_borg_anomaly.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_anomaly` (faction: borg, category: anomaly, 3 events)
- **Title:** Anomalous Moon (text key `STH_borg_anomaly.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `STH_anomaly_borg_variants.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Analysis nodes aboard \[Root.GetName\] indicate that following scans, \[From.GetName\] demonstrates abnormally severe ionic disturbances capable of mildly degrading Borg cortical implants.

Additional study has been calculated to be of higher value than any potential Drone losses.

## Description variant 2 of 2

Analysis nodes aboard \[Root.GetName\] indicate that following scans, \[From.GetName\] demonstrates abnormally severe gravimetric disturbances capable of temporarily disabling Borg inertial dampening fields.

Additional study has been calculated to be of higher value than any potential Drone losses.

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
