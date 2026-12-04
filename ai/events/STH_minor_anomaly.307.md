# Chroniton Pulses

- **Type:** Event
- **ID:** `STH_minor_anomaly.307`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.307](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.307)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Chroniton Pulses (text key `STH_minor_anomaly.307.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

Orbital scans of \[From.GetName\] have proven unable to pinpoint the exact location of the chroniton pulses, though leading indicators suggest the source is likely to be subterranean.

With no sign of dissipating, a full survey is proposed to isolate and study the source of the chroniton radiation.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Is Star: **no**
- **Not:** Global flag *"abronath2"* is set

## Options (1)

1. Begin the survey.

## Option 1 of 1: Begin the survey.

Button text key: `STH_minor_anomaly.307.a`

### Effects

- **The source:**
  - Create Archaeological Site: Shattered Crust
- ***Behind the scenes:***
  - Set global flag *"abronath2"*

### Flags set

`abronath2`

## Flags set by this event

`abronath2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
