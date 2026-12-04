# Surface Dilithium Deposits

- **Type:** Event
- **ID:** `STH_memorial_event.1`
- **Listed in:** [Events > STH_memorial_event](https://www.stnewhorizons.org/ai/events/groups/sth-memorial-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_memorial_event` (faction: generic, category: anomaly, 14 events)
- **Title:** Surface Dilithium Deposits (text key `STH_memorial_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_terra_nova_1` ([image](https://www.stnewhorizons.org/pictures/terraNova1.webp))
- **Source file:** `STH_anomaly_memorial.txt`

## Description

After scanning \[From.GetName\], the \[Root.GetFleetName\] has detected and successfully transfered substantial deposits of Dilithium from the surface, into the ship's cargo bay.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Carrier Flag: Tarakis
  - Apply modifier **"Unexplained Nightmares"**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_memorial_event.1.a`

### Effects

- **The owner:**
  - Large Scaling Dilithium Reward: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_memorial_event.2](https://www.stnewhorizons.org/ai/events/STH_memorial_event.2.md) after 180 days (random delay up to 90 days)

### Triggers events

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.2.md) (`STH_memorial_event.2`)

## Triggers (1)

Events this event fires:

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.2.md) (`STH_memorial_event.2`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Surface Dilithium Deposits](https://www.stnewhorizons.org/ai/events/STH_memorial_event.1.md) (`STH_memorial_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Surface Dilithium Deposits](https://www.stnewhorizons.org/ai/events/STH_memorial_event.1.md) (`STH_memorial_event.1`) <- **this event**
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.2.md) (`STH_memorial_event.2`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.10.md) (`STH_memorial_event.10`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.20.md) (`STH_memorial_event.20`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.21.md) (`STH_memorial_event.21`)
- depth 3: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.50.md) (`STH_memorial_event.50`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
