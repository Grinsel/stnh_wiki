# Anomalous Moon

- **Type:** Event
- **ID:** `STH_borg_anomaly.1`
- **Listed in:** [Events > STH_borg_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-borg-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_anomaly&selectedEvent=STH_borg_anomaly.1](https://www.stnewhorizons.org/events.html?namespace=STH_borg_anomaly&selectedEvent=STH_borg_anomaly.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_anomaly` (faction: borg, category: anomaly, 3 events)
- **Title:** Anomalous Moon (text key `STH_borg_anomaly.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `STH_anomaly_borg_variants.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Analysis nodes aboard \[Root.GetName\] indicate that following scans, \[From.GetName\] does not appear to be made up of a similar material to its parent planet. This and other astronomical indicators suggest that approximately 12 billion cycles ago \[From.GetName\] was a rogue planetoid, which has since been caught in its primary's gravity well.

## Description variant 2 of 2

Analysis nodes aboard \[Root.GetName\] indicate that following scans of \[From.GetName\], several large portions of its crust do not appear to be made up of a similar material to its parent planet. This and other astronomical indicators give a high probability that approximately 19 million cycles ago \[From.GetName\] was subjected to a significant impact event.

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
