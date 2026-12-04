# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.10`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.10](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_theCrossing2` ([image](https://www.stnewhorizons.org/pictures/theCrossing2.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

The alien vessel continues to approach the \[Root.GetFleetName\], despite \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\]'s attempt to initiate contact.

As the two vessels are within metres of each other, a giant frontal bay door opens on the alien ship in an attempt to bring the \[Root.GetFleetName\] into its interior. The order to reverse course comes too late, as the \[Root.GetFleetName\] is brought inside the alien vessel.

A giant chamber of unknown design and function holds the \[Root.GetFleetName\], filled with a helium atmosphere. The ship appears to be empty of life.

## Options (2)

1. Fire weapons!
2. Investigate the interior.

## Option 1 of 2: Fire weapons!

Button text key: `STH_theCrossing_event.10.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_theCrossing_event.20](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.20.md) after 1 days
    - **50:**
      - **Modifier:**
        - `add = 5`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `add = 10`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `add = 15`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `add = 20`
        - **The leader:**
          - Has Total Skill: at least 5
      - Trigger event [STH_theCrossing_event.21](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.21.md) after 1 days
    - **50:**
      - **Modifier:**
        - `add = -10`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `add = -20`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `add = -30`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `add = -40`
        - **The leader:**
          - Has Total Skill: at least 5
      - Trigger event [STH_theCrossing_event.22](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.22.md) after 1 days

### Triggers events

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.20.md) (`STH_theCrossing_event.20`)
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.21.md) (`STH_theCrossing_event.21`)
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.22.md) (`STH_theCrossing_event.22`)

## Option 2 of 2: Investigate the interior.

Button text key: `STH_theCrossing_event.10.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theCrossing_event.30](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) after 1 days

### Triggers events

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`)

## Triggered By (1)

Events that fire this event:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`) - via option 1 "Maintain hailing frequencies.", option 2 "Full reverse."

## Triggers (4)

Events this event fires:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.20.md) (`STH_theCrossing_event.20`) - from option 1
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.21.md) (`STH_theCrossing_event.21`) - from option 1
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.22.md) (`STH_theCrossing_event.22`) - from option 1
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`) - from option 2

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
