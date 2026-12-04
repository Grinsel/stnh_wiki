# Kolinahr

- **Type:** Event
- **ID:** `STH_vulcan_flavour.101`
- **Listed in:** [Events > STH_vulcan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_flavour&selectedEvent=STH_vulcan_flavour.101](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_flavour&selectedEvent=STH_vulcan_flavour.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_flavour` (faction: vulcan, category: misc, 5 events)
- **Title:** Kolinahr (text key `STH_vulcan_flavour.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kolinahr` ([image](https://www.stnewhorizons.org/pictures/kolinahr.webp))
- **Source file:** `STH_vulcan_flavour_events.txt`

## Description

\[From.GetName\] has arrived at the monastery at the base of Tai-la where \[From.GetSheHe\] will begin \[From.GetHerHis\] attempt to purge \[From.GetHerHim\]self of all emotion.

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- Is Infester: **no**
- The source exists

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `STH_vulcan_flavour.101.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - Trigger event [STH_vulcan_flavour.102](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.102.md) after 1440 days (random delay up to 720 days)
    - **50:**
      - **Modifier:**
        - `factor = 2`
        - **The source:**
          - Has Base Skill: at least 3
      - Trigger event [STH_vulcan_flavour.103](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.103.md) after 1440 days (random delay up to 720 days)
    - **25:**
      - **Modifier:**
        - `factor = 2`
        - **The source:**
          - Has Base Skill: at least 4
      - Trigger event [STH_vulcan_flavour.104](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.104.md) after 1440 days (random delay up to 720 days)

### Triggers events

- [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.102.md) (`STH_vulcan_flavour.102`)
- [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.103.md) (`STH_vulcan_flavour.103`)
- [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.104.md) (`STH_vulcan_flavour.104`)

## Triggers (3)

Events this event fires:

- [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.102.md) (`STH_vulcan_flavour.102`) - from option 1
- [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.103.md) (`STH_vulcan_flavour.103`) - from option 1
- [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.104.md) (`STH_vulcan_flavour.104`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.101.md) (`STH_vulcan_flavour.101`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.101.md) (`STH_vulcan_flavour.101`) <- **this event**
- depth 1: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.102.md) (`STH_vulcan_flavour.102`)
- depth 1: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.103.md) (`STH_vulcan_flavour.103`)
- depth 1: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.104.md) (`STH_vulcan_flavour.104`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
