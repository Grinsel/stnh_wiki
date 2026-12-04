# Samaritan Snare

- **Type:** Event
- **ID:** `STH_samaritan_snare_event.6`
- **Listed in:** [Events > STH_samaritan_snare_event](https://www.stnewhorizons.org/ai/events/groups/sth-samaritan-snare-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_samaritan_snare_event&selectedEvent=STH_samaritan_snare_event.6](https://www.stnewhorizons.org/events.html?namespace=STH_samaritan_snare_event&selectedEvent=STH_samaritan_snare_event.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_samaritan_snare_event` (faction: generic, category: anomaly, 12 events)
- **Title:** Samaritan Snare (text key `STH_samaritan_snare_event.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_samaritanSnare1` ([image](https://www.stnewhorizons.org/pictures/samaritanSnare1.webp))
- **Source file:** `STH_anomaly_samaritanSnare.txt`

## Description

Captain \[leader.GetName\] is forced to proceed alone with the repairs to the Pakled vessel. Given the precarious state of the ship's warp core, direct action could prove disastrous and destroy the ship along with the Captain.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"leader"*

## Options (2)

1. Attempt to trick the Pakled.
2. Attempt to intimidate the Pakled.

## Option 1 of 2: Attempt to trick the Pakled.

Button text key: `STH_samaritan_snare_event.6.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **85:**
      - Trigger event [STH_samaritan_snare_event.7](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.7.md)
    - **15:**
      - Trigger event [STH_samaritan_snare_event.8](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.8.md)

### Triggers events

- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.7.md) (`STH_samaritan_snare_event.7`)
- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.8.md) (`STH_samaritan_snare_event.8`)

## Option 2 of 2: Attempt to intimidate the Pakled.

Button text key: `STH_samaritan_snare_event.6.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_samaritan_snare_event.9](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.9.md)
    - **70:**
      - Trigger event [STH_samaritan_snare_event.10](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.10.md)

### Triggers events

- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.9.md) (`STH_samaritan_snare_event.9`)
- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.10.md) (`STH_samaritan_snare_event.10`)

## Triggered By (2)

Events that fire this event:

- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.4.md) (`STH_samaritan_snare_event.4`) - via option 1 "This is a disaster!"
- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.5.md) (`STH_samaritan_snare_event.5`) - via option 1 "This is a disaster!"

## Triggers (4)

Events this event fires:

- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.7.md) (`STH_samaritan_snare_event.7`) - from option 1
- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.8.md) (`STH_samaritan_snare_event.8`) - from option 1
- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.9.md) (`STH_samaritan_snare_event.9`) - from option 2
- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.10.md) (`STH_samaritan_snare_event.10`) - from option 2

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.1.md) (`STH_samaritan_snare_event.1`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.1.md) (`STH_samaritan_snare_event.1`)
- depth 1: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.2.md) (`STH_samaritan_snare_event.2`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.3.md) (`STH_samaritan_snare_event.3`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.4.md) (`STH_samaritan_snare_event.4`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.5.md) (`STH_samaritan_snare_event.5`)
- depth 3: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.6.md) (`STH_samaritan_snare_event.6`) <- **this event**
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.10.md) (`STH_samaritan_snare_event.10`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.7.md) (`STH_samaritan_snare_event.7`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.8.md) (`STH_samaritan_snare_event.8`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.9.md) (`STH_samaritan_snare_event.9`)
- depth 5: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.11.md) (`STH_samaritan_snare_event.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
