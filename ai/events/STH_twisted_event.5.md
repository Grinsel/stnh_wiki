# Ship breaks free

- **Type:** Event
- **ID:** `STH_twisted_event.5`
- **Listed in:** [Events > STH_twisted_event](https://www.stnewhorizons.org/ai/events/groups/sth-twisted-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_twisted_event&selectedEvent=STH_twisted_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_twisted_event&selectedEvent=STH_twisted_event.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_twisted_event` (faction: generic, category: anomaly, 6 events)
- **Title:** Ship breaks free (text key `STH_twisted_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_anomaly_twisted.txt`

## Description

Pushing the engines to their maximum causes severe stress to the ship's hull and it starts to break in areas mostly affected by the phenomenon, but finally the ship is able to break free and continue its journey in open space.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **no**

## Options (1)

1. That was a close call.

## Option 1 of 1: That was a close call.

Button text key: `STH_twisted_event.5.a`

## Triggered By (2)

Events that fire this event:

- [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.2.md) (`STH_twisted_event.2`) - via option 1 "Transfer all available power to the engines!"
- [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.3.md) (`STH_twisted_event.3`) - via option 1 "While the odds of escaping aren\`t good, transfer all power to the engines!"

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [A mysterious phenomenon appears](https://www.stnewhorizons.org/ai/events/STH_twisted_event.1.md) (`STH_twisted_event.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A mysterious phenomenon appears](https://www.stnewhorizons.org/ai/events/STH_twisted_event.1.md) (`STH_twisted_event.1`)
- depth 1: [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.2.md) (`STH_twisted_event.2`)
- depth 1: [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.3.md) (`STH_twisted_event.3`)
- depth 2: [Ship lost](https://www.stnewhorizons.org/ai/events/STH_twisted_event.4.md) (`STH_twisted_event.4`)
- depth 2: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_twisted_event.5.md) (`STH_twisted_event.5`) <- **this event**
- depth 2: [The phenomenon is gone](https://www.stnewhorizons.org/ai/events/STH_twisted_event.6.md) (`STH_twisted_event.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
