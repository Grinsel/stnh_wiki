# Long-Range Sensor Sweep Complete

- **Type:** Event
- **ID:** `STH_components.5073`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5073](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5073)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Long-Range Sensor Sweep Complete (text key `STH_components.5073.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_scanning` ([image](https://www.stnewhorizons.org/pictures/scanning.webp))
- **Source file:** `STH_component_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The crew of \[event_target:sth_flagship_sensor_sweep_fleet.GetName\] has completed a full Stellar Cartography Report for \[event_target:sth_flagship_sensor_sweep_system.GetName\]. Their survey combines anomaly review, subspace mapping, and long-baseline observational science into a package ready for Federation research institutes.

**Condition** (this text is used if):

- Is Sth Flagship Federation Actor: **yes**

## Description variant 2 of 4

The crew of \[event_target:sth_flagship_sensor_sweep_fleet.GetName\] has completed a quiet intelligence-grade sweep of \[event_target:sth_flagship_sensor_sweep_system.GetName\]. The public report is scientific enough; the classified annex is far more useful.

**Condition** (this text is used if):

- Is Sth Flagship Shadow Actor: **yes**

## Description variant 3 of 4

\[event_target:sth_flagship_sensor_sweep_fleet.GetName\] has completed an Adaptive Scan of \[event_target:sth_flagship_sensor_sweep_system.GetName\]. Spatial anomalies, defensive signatures, and exploitable subspace harmonics have been indexed for future adaptation.

**Condition** (this text is used if):

- Is Sth Flagship Borg Actor: **yes**

## Description variant 4 of 4

The crew of \[event_target:sth_flagship_sensor_sweep_fleet.GetName\] has completed a full-spectrum survey of \[event_target:sth_flagship_sensor_sweep_system.GetName\]. Sensor ghosts, anomalous gravitic traces, and subspace scatter have been folded into the ship's strategic archive, giving our analysts a cleaner picture of the region.

**Condition** (this text is used if):

- **None of these:**
  - Is Sth Flagship Federation Actor: **yes**
  - Is Sth Flagship Shadow Actor: **yes**
  - Is Sth Flagship Borg Actor: **yes**

## Options (1)

1. Log the findings.

## Option 1 of 1: Log the findings.

Button text key: `STH_components.5073.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
