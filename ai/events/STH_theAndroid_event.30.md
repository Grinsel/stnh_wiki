# The Android

- **Type:** Event
- **ID:** `STH_theAndroid_event.30`
- **Listed in:** [Events > STH_theAndroid_event](https://www.stnewhorizons.org/ai/events/groups/sth-theandroid-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.30](https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.30)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theAndroid_event` (faction: generic, category: anomaly, 11 events)
- **Title:** The Android (text key `STH_theAndroid_event.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theAndroid5` ([image](https://www.stnewhorizons.org/pictures/theAndroid5.webp))
- **Source file:** `STH_anomaly_theAndroid.txt`

## Description

The \[Root.GetFleetName\]'s chief engineer has managed to attach the Android's positronic net to a series of artificial stimuli simulating colony life before the attack.

While the approach is unable to provide the quick results a controlled disassembly of the Android could bring, it is far safer and allows the prospect of reactivating the being at a later date.

Ongoing study of the Android will take place on \[Root.Owner.Capital.GetName\].

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_theAndroid_event.30.a`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - **Depending on:**
      - Trigger: Has Leader Flag
      - **AndroidData:**
        - Set global flag *"data_observed"*
      - **AndroidLore:**
        - Set global flag *"lore_observed"*
      - **AndroidB4:**
        - Set global flag *"b4_observed"*
  - **The owner:**
    - Trigger event [STH_theAndroid_event.31](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) after 3600 days
- **The owner:**
  - Apply modifier **"Android study"**

### Triggers events

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`)

### Flags set

`b4_observed`, `data_observed`, `lore_observed`

## Triggered By (1)

Events that fire this event:

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1.md) (`STH_theAndroid_event.1`) - via option 3 "Passively study the Android."

## Triggers (1)

Events this event fires:

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md)
- depth 1: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1.md) (`STH_theAndroid_event.1`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.10.md) (`STH_theAndroid_event.10`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.20.md) (`STH_theAndroid_event.20`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.21.md) (`STH_theAndroid_event.21`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.30.md) (`STH_theAndroid_event.30`) <- **this event**
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.11.md) (`STH_theAndroid_event.11`)
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`)
- depth 4: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.32.md) (`STH_theAndroid_event.32`)
- depth 2: [`STH_fix.81`](https://www.stnewhorizons.org/ai/events/STH_fix.81.md)
- depth 2: [`STH_theAndroid_event.1001`](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1001.md)

## Flags set by this event

`b4_observed`, `data_observed`, `lore_observed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
