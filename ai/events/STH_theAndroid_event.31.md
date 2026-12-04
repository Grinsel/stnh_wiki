# The Android

- **Type:** Event
- **ID:** `STH_theAndroid_event.31`
- **Listed in:** [Events > STH_theAndroid_event](https://www.stnewhorizons.org/ai/events/groups/sth-theandroid-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.31](https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_theAndroid_event` (faction: generic, category: anomaly, 11 events)
- **Title:** The Android (text key `STH_theAndroid_event.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root.Capital_Scope`
- **Picture:** `sth_GFX_evt_theAndroid5` ([image](https://www.stnewhorizons.org/pictures/theAndroid5.webp))
- **Source file:** `STH_anomaly_theAndroid.txt`

## Description

Passive study of the \[From.GetName\] Android has progressed well, but many on \[Root.Capital.GetName\] now believe it is time to consider activating the being fully.

## Options (3)

1. Activate the Android.
2. Continue passive study for 10 more years.
3. Continue passive study indefinitely.

## Option 1 of 3: Activate the Android.

Button text key: `STH_theAndroid_event.31.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theAndroid_event.32](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.32.md) after 2 days

### Triggers events

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.32.md) (`STH_theAndroid_event.32`)

## Option 2 of 3: Continue passive study for 10 more years.

Button text key: `STH_theAndroid_event.31.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theAndroid_event.31](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) after 3600 days

### Triggers events

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`)

## Option 3 of 3: Continue passive study indefinitely.

Button text key: `STH_theAndroid_event.31.c`

### Effects

- ***Behind the scenes:***

## Triggered By (2)

Events that fire this event:

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.30.md) (`STH_theAndroid_event.30`) - via option 1 "Understood."
- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`) - via option 2 "Continue passive study for 10 more years."

## Triggers (2)

Events this event fires:

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`) - from option 2
- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.32.md) (`STH_theAndroid_event.32`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md)
- depth 1: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1.md) (`STH_theAndroid_event.1`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.10.md) (`STH_theAndroid_event.10`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.20.md) (`STH_theAndroid_event.20`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.21.md) (`STH_theAndroid_event.21`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.30.md) (`STH_theAndroid_event.30`)
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.11.md) (`STH_theAndroid_event.11`)
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`) <- **this event**
- depth 4: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.32.md) (`STH_theAndroid_event.32`)
- depth 2: [`STH_fix.81`](https://www.stnewhorizons.org/ai/events/STH_fix.81.md)
- depth 2: [`STH_theAndroid_event.1001`](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1001.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
