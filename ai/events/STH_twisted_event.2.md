# We are stuck!

- **Type:** Event
- **ID:** `STH_twisted_event.2`
- **Listed in:** [Events > STH_twisted_event](https://www.stnewhorizons.org/ai/events/groups/sth-twisted-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_twisted_event&selectedEvent=STH_twisted_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_twisted_event&selectedEvent=STH_twisted_event.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_twisted_event` (faction: generic, category: anomaly, 6 events)
- **Title:** We are stuck! (text key `STH_twisted_event.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_twisteddistortions1` ([image](https://www.stnewhorizons.org/pictures/twisteddistortions1.webp))
- **Source file:** `STH_anomaly_twisted.txt`

## Description

Our attempts to break free from the phenomenon that surrounds us have been unsuccessful as the phenomenon seems to have a tight grip of the ship. And what is worse it seems that the phenomenon has started to spread form outside of the ship to the inside severely distorting the parts of the ship it comes into contact with.

## Options (2)

1. Transfer all available power to the engines!
2. As our attempt to break free wasn\`t successful it might be best to stay put.

## Option 1 of 2: Transfer all available power to the engines!

Button text key: `STH_twisted_event.2.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_twisted_event.4](https://www.stnewhorizons.org/ai/events/STH_twisted_event.4.md) after 5 days (random delay up to 3 days)
    - **40:**
      - Trigger event [STH_twisted_event.5](https://www.stnewhorizons.org/ai/events/STH_twisted_event.5.md) after 5 days (random delay up to 3 days)

### Triggers events

- [Ship lost](https://www.stnewhorizons.org/ai/events/STH_twisted_event.4.md) (`STH_twisted_event.4`)
- [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_twisted_event.5.md) (`STH_twisted_event.5`)

## Option 2 of 2: As our attempt to break free wasn\`t successful it might be best to stay put.

Button text key: `STH_twisted_event.2.b`

### Effects

- Trigger event [STH_twisted_event.6](https://www.stnewhorizons.org/ai/events/STH_twisted_event.6.md) after 5 days (random delay up to 3 days)

### Triggers events

- [The phenomenon is gone](https://www.stnewhorizons.org/ai/events/STH_twisted_event.6.md) (`STH_twisted_event.6`)

## Triggered By (1)

Events that fire this event:

- [A mysterious phenomenon appears](https://www.stnewhorizons.org/ai/events/STH_twisted_event.1.md) (`STH_twisted_event.1`) - via option 1 "Try to break loose from the phenomenon."

## Triggers (3)

Events this event fires:

- [Ship lost](https://www.stnewhorizons.org/ai/events/STH_twisted_event.4.md) (`STH_twisted_event.4`) - from option 1
- [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_twisted_event.5.md) (`STH_twisted_event.5`) - from option 1
- [The phenomenon is gone](https://www.stnewhorizons.org/ai/events/STH_twisted_event.6.md) (`STH_twisted_event.6`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [A mysterious phenomenon appears](https://www.stnewhorizons.org/ai/events/STH_twisted_event.1.md) (`STH_twisted_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A mysterious phenomenon appears](https://www.stnewhorizons.org/ai/events/STH_twisted_event.1.md) (`STH_twisted_event.1`)
- depth 1: [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.2.md) (`STH_twisted_event.2`) <- **this event**
- depth 1: [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.3.md) (`STH_twisted_event.3`)
- depth 2: [Ship lost](https://www.stnewhorizons.org/ai/events/STH_twisted_event.4.md) (`STH_twisted_event.4`)
- depth 2: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_twisted_event.5.md) (`STH_twisted_event.5`)
- depth 2: [The phenomenon is gone](https://www.stnewhorizons.org/ai/events/STH_twisted_event.6.md) (`STH_twisted_event.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
