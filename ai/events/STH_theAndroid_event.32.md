# The Android

- **Type:** Event
- **ID:** `STH_theAndroid_event.32`
- **Listed in:** [Events > STH_theAndroid_event](https://www.stnewhorizons.org/ai/events/groups/sth-theandroid-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.32](https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_theAndroid_event` (faction: generic, category: anomaly, 11 events)
- **Title:** The Android (text key `STH_theAndroid_event.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root.Capital_Scope`
- **Picture:** `sth_GFX_evt_theAndroid3` ([image](https://www.stnewhorizons.org/pictures/theAndroid3.webp))
- **Source file:** `STH_anomaly_theAndroid.txt`

## Description

After many hours of work, the engineers on \[Root.Capital.GetName\] are able to fully re-assemble the android.

On activation the android opens its eyes and sits upright on the table. Unsure, it asks who the engineers are, and what its purpose is.

After much conversation, it becomes clear that the android requires time and resources to fully develop, and the engineering team leader arranges for a larger facility to be made available to tutor it further.

As the suborbital shuttle is about to depart, the lead engineer reflects that they hadn't yet asked the Android his name.

'My name is \[FromFrom.GetName\]', it responds.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove modifier **"Android study"**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_theAndroid_event.32.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theAndroid_event.11](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.11.md) after 1800 days

### Triggers events

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.11.md) (`STH_theAndroid_event.11`)

## Triggered By (1)

Events that fire this event:

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`) - via option 1 "Activate the Android."

## Triggers (1)

Events this event fires:

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.11.md) (`STH_theAndroid_event.11`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md)
- depth 1: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1.md) (`STH_theAndroid_event.1`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.10.md) (`STH_theAndroid_event.10`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.20.md) (`STH_theAndroid_event.20`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.21.md) (`STH_theAndroid_event.21`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.30.md) (`STH_theAndroid_event.30`)
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.11.md) (`STH_theAndroid_event.11`)
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`)
- depth 4: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.32.md) (`STH_theAndroid_event.32`) <- **this event**
- depth 2: [`STH_fix.81`](https://www.stnewhorizons.org/ai/events/STH_fix.81.md)
- depth 2: [`STH_theAndroid_event.1001`](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1001.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
