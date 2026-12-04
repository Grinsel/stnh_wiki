# The \[From.From.GetName\] Incident

- **Type:** Event
- **ID:** `STH_theTerratinIncident_event.4`
- **Listed in:** [Events > STH_theTerratinIncident_event](https://www.stnewhorizons.org/ai/events/groups/sth-theterratinincident-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theTerratinIncident_event` (faction: generic, category: anomaly, 16 events)
- **Title:** The \[From.From.GetName\] Incident (text key `STH_theTerratinIncident_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theTerratinIncident4` ([image](https://www.stnewhorizons.org/pictures/theTerratinIncident4.webp))
- **Source file:** `STH_anomaly_theTerratinIncident.txt`

## Description

The \[Root.GetFleetName\] breaks orbit and prepares to enter warp. Still shrinking, Captain \[Root.GetLeaderName\] surmises that withdrawing from the system will halt or reverse the process, giving the scientists at home time to research the matter more thoroughly.

Leaving orbit does halt the shrinking, however it is not reversed. Several days pass while the crew desperately try to reverse their condition, until at last a transporter specialist proposes using the transporters to 'reset' the molecular structure of each crewmember.

The process works, however several of the crew continue to suffer psychological illness as a side effect of the process, including Captain \[Root.GetLeaderName\] who turns to substance abuse as a result of their experience.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_theTerratinIncident_event.4.a`

### Effects

- **The owner:**
  - Gain Influence -50, Physics Research +100
- **The leader:**
  - Gain trait: **Substance Abuser**

## Triggered By (2)

Events that fire this event:

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`) - via option 1 "Leave orbit and prepare to warp."
- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.10.md) (`STH_theTerratinIncident_event.10`) - via option 2 "Leave orbit and prepare to warp."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.4.md) (`STH_theTerratinIncident_event.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
