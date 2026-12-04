# A mysterious phenomenon appears

- **Type:** Event
- **ID:** `STH_twisted_event.1`
- **Listed in:** [Events > STH_twisted_event](https://www.stnewhorizons.org/ai/events/groups/sth-twisted-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_twisted_event&selectedEvent=STH_twisted_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_twisted_event&selectedEvent=STH_twisted_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_twisted_event` (faction: generic, category: anomaly, 6 events)
- **Title:** A mysterious phenomenon appears (text key `STH_twisted_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `From`
- **Picture:** `sth_GFX_evt_twistedphenomenon1` ([image](https://www.stnewhorizons.org/pictures/twistedphenomenon1.webp))
- **Source file:** `STH_anomaly_twisted.txt`

## Description

Our ship has discovered a strange space phenomenon, which surrounds the ship before it has time to do anything...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **yes**

## Options (2)

1. Try to break loose from the phenomenon.
2. Study the phenomenon.

## Option 1 of 2: Try to break loose from the phenomenon.

Button text key: `STH_twisted_event.1.a`

### Effects

- Trigger event [STH_twisted_event.2](https://www.stnewhorizons.org/ai/events/STH_twisted_event.2.md) after 5 days (random delay up to 3 days)

### Triggers events

- [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.2.md) (`STH_twisted_event.2`)

## Option 2 of 2: Study the phenomenon.

Button text key: `STH_twisted_event.1.b`

### Effects

- Trigger event [STH_twisted_event.3](https://www.stnewhorizons.org/ai/events/STH_twisted_event.3.md) after 5 days (random delay up to 3 days)

### Triggers events

- [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.3.md) (`STH_twisted_event.3`)

## Triggers (2)

Events this event fires:

- [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.2.md) (`STH_twisted_event.2`) - from option 1
- [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.3.md) (`STH_twisted_event.3`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [A mysterious phenomenon appears](https://www.stnewhorizons.org/ai/events/STH_twisted_event.1.md) (`STH_twisted_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A mysterious phenomenon appears](https://www.stnewhorizons.org/ai/events/STH_twisted_event.1.md) (`STH_twisted_event.1`) <- **this event**
- depth 1: [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.2.md) (`STH_twisted_event.2`)
- depth 1: [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.3.md) (`STH_twisted_event.3`)
- depth 2: [Ship lost](https://www.stnewhorizons.org/ai/events/STH_twisted_event.4.md) (`STH_twisted_event.4`)
- depth 2: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_twisted_event.5.md) (`STH_twisted_event.5`)
- depth 2: [The phenomenon is gone](https://www.stnewhorizons.org/ai/events/STH_twisted_event.6.md) (`STH_twisted_event.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
