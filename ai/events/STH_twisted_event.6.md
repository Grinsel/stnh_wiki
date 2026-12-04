# The phenomenon is gone

- **Type:** Event
- **ID:** `STH_twisted_event.6`
- **Listed in:** [Events > STH_twisted_event](https://www.stnewhorizons.org/ai/events/groups/sth-twisted-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_twisted_event&selectedEvent=STH_twisted_event.6](https://www.stnewhorizons.org/events.html?namespace=STH_twisted_event&selectedEvent=STH_twisted_event.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_twisted_event` (faction: generic, category: anomaly, 6 events)
- **Title:** The phenomenon is gone (text key `STH_twisted_event.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_anomaly_twisted.txt`

## Description

After filling the entire ship and distorting every part of it, the strange phenomenon seems to be gone as quickly as it first appeared. Later however it is discovered that more than 20 million gigaquads of data has been left into the ship's computers, while the entire ship's database has also been downloaded.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **no**

## Options (1)

1. Almost like someone tried to communicate with us.

## Option 1 of 1: Almost like someone tried to communicate with us.

Button text key: `STH_twisted_event.6.a`

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Physics Research
  - **Large Scaling Research Reward:**
    - Research Type: Engineering Research
  - **Large Scaling Research Reward:**
    - Research Type: Society Research

## Triggered By (2)

Events that fire this event:

- [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.2.md) (`STH_twisted_event.2`) - via option 2 "As our attempt to break free wasn\`t successful it might be best to stay put."
- [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.3.md) (`STH_twisted_event.3`) - via option 2 "Another option could be to just try and wait out the phenomenon."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [A mysterious phenomenon appears](https://www.stnewhorizons.org/ai/events/STH_twisted_event.1.md) (`STH_twisted_event.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A mysterious phenomenon appears](https://www.stnewhorizons.org/ai/events/STH_twisted_event.1.md) (`STH_twisted_event.1`)
- depth 1: [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.2.md) (`STH_twisted_event.2`)
- depth 1: [We are stuck!](https://www.stnewhorizons.org/ai/events/STH_twisted_event.3.md) (`STH_twisted_event.3`)
- depth 2: [Ship lost](https://www.stnewhorizons.org/ai/events/STH_twisted_event.4.md) (`STH_twisted_event.4`)
- depth 2: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_twisted_event.5.md) (`STH_twisted_event.5`)
- depth 2: [The phenomenon is gone](https://www.stnewhorizons.org/ai/events/STH_twisted_event.6.md) (`STH_twisted_event.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
