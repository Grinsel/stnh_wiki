# Ambush in the Nebula

- **Type:** Event
- **ID:** `STH_investigations.6`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.6](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_investigations` (faction: generic, category: misc, 15 events)
- **Title:** Ambush in the Nebula (text key `STH_investigations.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nebula1` ([image](https://www.stnewhorizons.org/pictures/nebula1.webp))
- **Source file:** `STH_investigation_events.txt`

## Description

Sir! We are detecting pirates coming from deeper within the Nebula, it appears they have set an ambush for unwary vessels. They are heading our way weapons hot, we should bring them to account for their actions.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - **Random System Planet:**
    - **Where:**
      - Is M Class: **no**
    - Create Pirate Country: **yes**
    - Create Pirate Fleet: **yes**

## Options (1)

1. Red Alert.

## Option 1 of 1: Red Alert.

Button text key: `STH_investigations.6.a`

### Effects

- **The leader:**
  - +250 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_investigations.3`](https://www.stnewhorizons.org/ai/events/STH_investigations.3.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_investigations.3`](https://www.stnewhorizons.org/ai/events/STH_investigations.3.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.3`](https://www.stnewhorizons.org/ai/events/STH_investigations.3.md)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.4.md) (`STH_investigations.4`)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.5.md) (`STH_investigations.5`)
- depth 1: [Ambush in the Nebula](https://www.stnewhorizons.org/ai/events/STH_investigations.6.md) (`STH_investigations.6`) <- **this event**
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.7.md) (`STH_investigations.7`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
