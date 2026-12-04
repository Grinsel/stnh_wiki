# Chroniton Pulses

- **Type:** Event
- **ID:** `STH_minor_anomaly.305`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.305](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.305)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Chroniton Pulses (text key `STH_minor_anomaly.305.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

Orbital scans of \[From.GetName\] have proven unable to pinpoint the exact location of the chroniton pulses, though leading indicators suggest the source is likely to be subterranean.

With no sign of dissipating, a full survey is proposed to isolate and study the source of the chroniton radiation.

## Options (1)

1. Begin the survey.

## Option 1 of 1: Begin the survey.

Button text key: `STH_minor_anomaly.305.a`

### Effects

- **The source:**
  - Create Archaeological Site: Ship out of Time
- ***Behind the scenes:***
  - Set global flag *"ship_out_of_time"*

### Flags set

`ship_out_of_time`

## Flags set by this event

`ship_out_of_time`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
