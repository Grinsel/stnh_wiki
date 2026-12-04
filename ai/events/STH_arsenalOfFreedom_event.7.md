# Arsenal of Freedom

- **Type:** Event
- **ID:** `STH_arsenalOfFreedom_event.7`
- **Listed in:** [Events > STH_arsenalOfFreedom_event](https://www.stnewhorizons.org/ai/events/groups/sth-arsenaloffreedom-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_arsenalOfFreedom_event&selectedEvent=STH_arsenalOfFreedom_event.7](https://www.stnewhorizons.org/events.html?namespace=STH_arsenalOfFreedom_event&selectedEvent=STH_arsenalOfFreedom_event.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_arsenalOfFreedom_event` (faction: generic, category: anomaly, 10 events)
- **Title:** Arsenal of Freedom (text key `STH_arsenalOfFreedom_event.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_anomaly_arsenalOfFreedom.txt`

## Description

The helmsman of the \[Root.GetFleetName\] makes the decision to leave orbit to save the ship from imminent destruction, presuming in the communications blackout that the away team have been lost.

The weapons platform follows however, and after a series of inspired maneuvers throughout the star system the platform finally catches up with the \[Root.GetFleetName\]. A lucky shot knocks out the ship's antimatter containment safeguards, and the ship is vaporised with all hands lost. The weapons platform is caught in the blast, and somehow the energy is channeled back to the platform's power transfer beam to the planet. The drone facility on the surface is destroyed, killing the away team.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_arsenalOfFreedom_event.7.a`

### Effects

- **Kill leader:**
  - Show Notification: **no**
- **The fleet:**
  - Destroy Fleet: This

## Triggered By (1)

Events that fire this event:

- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.1.md) (`STH_arsenalOfFreedom_event.1`) - via option 3 "The away team is expendable, leave orbit."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.1.md) (`STH_arsenalOfFreedom_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.1.md) (`STH_arsenalOfFreedom_event.1`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.2.md) (`STH_arsenalOfFreedom_event.2`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.3.md) (`STH_arsenalOfFreedom_event.3`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.4.md) (`STH_arsenalOfFreedom_event.4`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.5.md) (`STH_arsenalOfFreedom_event.5`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.6.md) (`STH_arsenalOfFreedom_event.6`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.7.md) (`STH_arsenalOfFreedom_event.7`) <- **this event**
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.8.md) (`STH_arsenalOfFreedom_event.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
