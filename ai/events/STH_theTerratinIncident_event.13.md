# The \[From.From.GetName\] Incident

- **Type:** Event
- **ID:** `STH_theTerratinIncident_event.13`
- **Listed in:** [Events > STH_theTerratinIncident_event](https://www.stnewhorizons.org/ai/events/groups/sth-theterratinincident-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.13](https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.13)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theTerratinIncident_event` (faction: generic, category: anomaly, 16 events)
- **Title:** The \[From.From.GetName\] Incident (text key `STH_theTerratinIncident_event.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_anomaly_theTerratinIncident.txt`

## Description

Captain \[Root.GetLeaderName\] orders the immediate bombardment of the planet from orbit, hoping to eliminate any technology from the surface that may have caused the crew's shrinkage. After several minutes a transmission is received and a woman introduces herself as the leader of a city, hidden by virtue of its small size.

Declaring their intention to eliminate the \[Root.GetFleetName\]'s threat to their world, she apologises for what is about to occur.

From the surface a swarm of plasma torpedos hundreds of thousands strong are launched. As they connect with the \[Root.GetFleetName\]'s Shields their individual power is minimal, however after several seconds - and several thousand hits - they penetrate the protective barrier and obliterate the \[Root.GetFleetName\], killing all hands.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_theTerratinIncident_event.13.a`

### Effects

- **Kill leader:**
  - Show Notification: **no**
- **The fleet:**
  - Destroy Fleet: This

## Triggered By (1)

Events that fire this event:

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`) - via option 3 "Bombard the planet from orbit!"

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.13.md) (`STH_theTerratinIncident_event.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
