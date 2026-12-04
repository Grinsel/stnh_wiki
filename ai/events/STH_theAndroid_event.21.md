# The Android

- **Type:** Event
- **ID:** `STH_theAndroid_event.21`
- **Listed in:** [Events > STH_theAndroid_event](https://www.stnewhorizons.org/ai/events/groups/sth-theandroid-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.21](https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.21)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theAndroid_event` (faction: generic, category: anomaly, 11 events)
- **Title:** The Android (text key `STH_theAndroid_event.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theAndroid3` ([image](https://www.stnewhorizons.org/pictures/theAndroid3.webp))
- **Source file:** `STH_anomaly_theAndroid.txt`

## Description

After many hours of work, the \[Root.GetFleetName\]'s chief engineer has failed in the attempt to fully disassemble the android and analyse its positronic net. Cascading feedback loops have rendered the net inert. While the effort was destructive, some data gained from the study has been procured.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_theAndroid_event.21.a`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - **Depending on:**
      - Trigger: Has Leader Flag
      - **AndroidData:**
        - Set global flag *"data_disassembled"*
      - **AndroidLore:**
        - Set global flag *"lore_disassembled"*
      - **AndroidB4:**
        - Set global flag *"b4_disassembled"*
- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
  - **Very Small Scaling Research Reward:**
    - Research Type: Society Research

### Flags set

`b4_disassembled`, `data_disassembled`, `lore_disassembled`

## Triggered By (1)

Events that fire this event:

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1.md) (`STH_theAndroid_event.1`) - via option 2 "Disassemble the Android."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md)
- depth 1: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1.md) (`STH_theAndroid_event.1`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.10.md) (`STH_theAndroid_event.10`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.20.md) (`STH_theAndroid_event.20`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.21.md) (`STH_theAndroid_event.21`) <- **this event**
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.30.md) (`STH_theAndroid_event.30`)
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.11.md) (`STH_theAndroid_event.11`)
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`)
- depth 4: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.32.md) (`STH_theAndroid_event.32`)
- depth 2: [`STH_fix.81`](https://www.stnewhorizons.org/ai/events/STH_fix.81.md)
- depth 2: [`STH_theAndroid_event.1001`](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1001.md)

## Flags set by this event

`b4_disassembled`, `data_disassembled`, `lore_disassembled`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
