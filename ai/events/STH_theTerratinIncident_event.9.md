# The \[From.From.GetName\] Incident

- **Type:** Event
- **ID:** `STH_theTerratinIncident_event.9`
- **Listed in:** [Events > STH_theTerratinIncident_event](https://www.stnewhorizons.org/ai/events/groups/sth-theterratinincident-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.9](https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.9)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theTerratinIncident_event` (faction: generic, category: anomaly, 16 events)
- **Title:** The \[From.From.GetName\] Incident (text key `STH_theTerratinIncident_event.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theTerratinIncident1` ([image](https://www.stnewhorizons.org/pictures/theTerratinIncident1.webp))
- **Source file:** `STH_anomaly_theTerratinIncident.txt`

## Description

Captain \[Root.GetLeaderName\] orders the remaining crew of the \[Root.GetFleetName\] to bombard the city from orbit, condemning the crew to their fate. On the surface, a mob from the city storm the facility the ship's crew are being held in.

Enraged by their belief that the \[Root.GetFleetName\] is responsible for the volcanic activity on the planet, they prepare to slaughter the prisoners with crude laser weapons, before everything around them is vaporised in a hail of energy from the sky. In orbit Captain \[Root.GetLeaderName\] orders the \[Root.GetFleetName\] to warp, leaving the city inhabitants to their fate.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_theTerratinIncident_event.9.a`

### Effects

- **The owner:**
  - Gain Influence -150, Physics Research +50

## Triggered By (1)

Events that fire this event:

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.5.md) (`STH_theTerratinIncident_event.5`) - via option 3 "Destroy the city."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.5.md) (`STH_theTerratinIncident_event.5`)
- depth 2: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.9.md) (`STH_theTerratinIncident_event.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
