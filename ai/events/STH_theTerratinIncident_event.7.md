# The \[From.From.GetName\] Incident

- **Type:** Event
- **ID:** `STH_theTerratinIncident_event.7`
- **Listed in:** [Events > STH_theTerratinIncident_event](https://www.stnewhorizons.org/ai/events/groups/sth-theterratinincident-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.7](https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theTerratinIncident_event` (faction: generic, category: anomaly, 16 events)
- **Title:** The \[From.From.GetName\] Incident (text key `STH_theTerratinIncident_event.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theTerratinIncident4` ([image](https://www.stnewhorizons.org/pictures/theTerratinIncident4.webp))
- **Source file:** `STH_anomaly_theTerratinIncident.txt`

## Description

The negotiations fail. As Captain \[Root.GetLeaderName\] tries to arrange the return of the crew a mob from the city storm the facility they are being held in.

Enraged by their belief that the \[Root.GetFleetName\] is responsible for the volcanic activity on the planet, they slaughter the prisoners with crude laser weapons. In orbit Captain \[Root.GetLeaderName\] orders the \[Root.GetFleetName\] to depart the system, leaving the city inhabitants to their fate.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_theTerratinIncident_event.7.a`

### Effects

- **The owner:**
  - Gain Influence -50, Physics Research +50

## Triggered By (1)

Events that fire this event:

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.5.md) (`STH_theTerratinIncident_event.5`) - via option 1 "Open a channel to the city, let's negotiate."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.5.md) (`STH_theTerratinIncident_event.5`)
- depth 2: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.7.md) (`STH_theTerratinIncident_event.7`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
