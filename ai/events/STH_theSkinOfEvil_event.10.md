# Skin of Evil

- **Type:** Event
- **ID:** `STH_theSkinOfEvil_event.10`
- **Listed in:** [Events > STH_theSkinOfEvil_fail](https://www.stnewhorizons.org/ai/events/groups/sth-theskinofevil-fail.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSkinOfEvil_fail&selectedEvent=STH_theSkinOfEvil_event.10](https://www.stnewhorizons.org/events.html?namespace=STH_theSkinOfEvil_fail&selectedEvent=STH_theSkinOfEvil_event.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSkinOfEvil_fail` (faction: generic, category: anomaly, 13 events)
- **Title:** Skin of Evil (text key `STH_theSkinOfEvil_event.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSkinOfEvil5` ([image](https://www.stnewhorizons.org/pictures/theSkinOfEvil5.webp))
- **Source file:** `STH_anomaly_theSkinOfEvil.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

'It will be fun killing you!' says the being with jubilation, proceeding to fire a coherent beam of energy at Captain \[Root.GetLeaderName\]. The Captain is vaporised.

With the brutal display of sheer power, the rest of the away team retreats to their shuttle, before returning to the \[Root.GetFleetName\]. The First Officer orders a quarantine buoy deployed around the planet, so that no one else would ever foolishly raise the ire of the being on the planet.

**Condition** (this text is used if):

- **The owner:**
  - Has Transporters: **no**

## Description variant 2 of 2

'It will be fun killing you!' says the being with jubilation, proceeding to fire a coherent beam of energy at Captain \[Root.GetLeaderName\]. The Captain is vaporised.

With the brutal display of sheer power, the rest of the away team retreats and beams back to the \[Root.GetFleetName\]. The First Officer orders a quarantine buoy deployed around the planet, so that no one else would ever foolishly raise the ire of the being on the planet.

**Condition** (this text is used if):

- **The owner:**
  - Has Transporters: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"shipCaptain"*

## Options (1)

1. Too bad.

## Option 1 of 1: Too bad.

Button text key: `STH_theSkinOfEvil_event.10.a`

### Effects

- Trigger event [STH_theSkinOfEvil_event.9](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.9.md)

### Triggers events

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.9.md) (`STH_theSkinOfEvil_event.9`)

## Triggered By (1)

Events that fire this event:

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.1.md) (`STH_theSkinOfEvil_event.1`) - via option 2 "Get out of our way, thing!"

## Triggers (1)

Events this event fires:

- [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.9.md) (`STH_theSkinOfEvil_event.9`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.1.md) (`STH_theSkinOfEvil_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.1.md) (`STH_theSkinOfEvil_event.1`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.10.md) (`STH_theSkinOfEvil_event.10`) <- **this event**
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.11.md) (`STH_theSkinOfEvil_event.11`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.2.md) (`STH_theSkinOfEvil_event.2`)
- depth 1: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.3.md) (`STH_theSkinOfEvil_event.3`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.9.md) (`STH_theSkinOfEvil_event.9`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.4.md) (`STH_theSkinOfEvil_event.4`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.5.md) (`STH_theSkinOfEvil_event.5`)
- depth 2: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.6.md) (`STH_theSkinOfEvil_event.6`)
- depth 3: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.7.md) (`STH_theSkinOfEvil_event.7`)
- depth 3: [Skin of Evil](https://www.stnewhorizons.org/ai/events/STH_theSkinOfEvil_event.8.md) (`STH_theSkinOfEvil_event.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
