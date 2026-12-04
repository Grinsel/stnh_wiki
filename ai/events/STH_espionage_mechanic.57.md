# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.57`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.57](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.57)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.57.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

Having failed their mission the Tal Shiar have deemed that operative \[sth_talshiar_agent_unrest.GetName\] is of no further use to the organisation. Failure will not be tolerated and their service is no longer required.

## Options (1)

1. Failure was never an option.

## Option 1 of 1: Failure was never an option.

Button text key: `STH_espionage_mechanic.57.a`

### Effects

- Huge Fixed Influence Reward: **yes**
- **Target "sth talshiar agent unrest":**
  - **Kill leader:**
    - Show Notification: **yes**

## Triggered By (1)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.55.md) (`STH_espionage_mechanic.55`) - via option 1 "Unacceptable."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.55.md) (`STH_espionage_mechanic.55`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.55.md) (`STH_espionage_mechanic.55`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.57.md) (`STH_espionage_mechanic.57`) <- **this event**
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.58.md) (`STH_espionage_mechanic.58`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
