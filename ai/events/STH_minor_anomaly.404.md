# Ancient Remnants

- **Type:** Event
- **ID:** `STH_minor_anomaly.404`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.404](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.404)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Ancient Remnants (text key `STH_minor_anomaly.404.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

Orbital scans of \[From.GetName\] have located what appears to be an ancient militarised facility lying in ruins covering a portion of this planet, which has a strange dampening effect on our sensors across the area.

With no sign of the dampening field dissipating, a full survey is proposed to investigate these ruins.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Is M Class: **yes**
- **Not:** Global flag *"tkon_ruins_1"* is set

## Options (1)

1. Begin the survey.

## Option 1 of 1: Begin the survey.

Button text key: `STH_minor_anomaly.404.a`

### Effects

- **The source:**
  - Create Archaeological Site: Ancient Drone Facility
- ***Behind the scenes:***
  - Set global flag *"tkon_ruins_1"*

### Flags set

`tkon_ruins_1`

## Flags set by this event

`tkon_ruins_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
