# Memorial

- **Type:** Event
- **ID:** `STH_memorial_event.2`
- **Listed in:** [Events > STH_memorial_event](https://www.stnewhorizons.org/ai/events/groups/sth-memorial-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_memorial_event` (faction: generic, category: anomaly, 14 events)
- **Title:** Memorial (text key `STH_memorial_event.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_memorial1` ([image](https://www.stnewhorizons.org/pictures/memorial1.webp))
- **Source file:** `STH_anomaly_memorial.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has reported a number of vivid and disruptive nightmares, which have begun to impact \[Root.Leader.GetHerHis\] performance.

Believing \[Root.Leader.GetHerHim\]self to be engaged in a military operation which quickly turns into a massacre of unarmed civilians, \[Root.GetLeaderName\] has no explanation for the life-like dreams.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_memorial_event.2.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_memorial_event.10](https://www.stnewhorizons.org/ai/events/STH_memorial_event.10.md) after 7 days (random delay up to 2 days)
    - **5:**
      - Trigger event [STH_memorial_event.20](https://www.stnewhorizons.org/ai/events/STH_memorial_event.20.md) after 7 days (random delay up to 2 days)
    - **5:**
      - Trigger event [STH_memorial_event.21](https://www.stnewhorizons.org/ai/events/STH_memorial_event.21.md) after 7 days (random delay up to 2 days)

### Triggers events

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.10.md) (`STH_memorial_event.10`)
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.20.md) (`STH_memorial_event.20`)
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.21.md) (`STH_memorial_event.21`)

## Triggered By (1)

Events that fire this event:

- [Surface Dilithium Deposits](https://www.stnewhorizons.org/ai/events/STH_memorial_event.1.md) (`STH_memorial_event.1`) - via option 1 "Understood."

## Triggers (3)

Events this event fires:

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.10.md) (`STH_memorial_event.10`) - from option 1
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.20.md) (`STH_memorial_event.20`) - from option 1
- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.21.md) (`STH_memorial_event.21`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Surface Dilithium Deposits](https://www.stnewhorizons.org/ai/events/STH_memorial_event.1.md) (`STH_memorial_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Surface Dilithium Deposits](https://www.stnewhorizons.org/ai/events/STH_memorial_event.1.md) (`STH_memorial_event.1`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.2.md) (`STH_memorial_event.2`) <- **this event**
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.10.md) (`STH_memorial_event.10`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.20.md) (`STH_memorial_event.20`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.21.md) (`STH_memorial_event.21`)
- depth 3: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.50.md) (`STH_memorial_event.50`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
