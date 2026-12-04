# Memorial

- **Type:** Event
- **ID:** `STH_memorial_event.80`
- **Listed in:** [Events > STH_memorial_event](https://www.stnewhorizons.org/ai/events/groups/sth-memorial-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.80](https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.80)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_memorial_event` (faction: generic, category: anomaly, 14 events)
- **Title:** Memorial (text key `STH_memorial_event.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_memorial2` ([image](https://www.stnewhorizons.org/pictures/memorial2.webp))
- **Source file:** `STH_anomaly_memorial.txt`

## Description

The monument on \[From.GetName\] has been successfully repaired.

While the painful memories imparted by the device remain, they are no longer presented out of order and instead form a cohesive narrative.

Most who experience it are deeply affected by the message.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Has deposit **Faulty Tarakis Monument**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_memorial_event.80.a`

### Effects

- **The source:**
  - Remove deposit: **Faulty Tarakis Monument**
  - Add deposit: **Tarakis Monument**
- ***Behind the scenes:***
  - Trigger event [STH_memorial_event.100](https://www.stnewhorizons.org/ai/events/STH_memorial_event.100.md) after 180 days (random delay up to 30 days)

### Triggers events

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.100.md) (`STH_memorial_event.100`)

## Triggered By (1)

Events that fire this event:

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.60.md) (`STH_memorial_event.60`) - via option 2 "Repair the monument."

## Triggers (1)

Events this event fires:

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.100.md) (`STH_memorial_event.100`) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.60.md) (`STH_memorial_event.60`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.60.md) (`STH_memorial_event.60`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.70.md) (`STH_memorial_event.70`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.71.md) (`STH_memorial_event.71`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.80.md) (`STH_memorial_event.80`) <- **this event**
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.81.md) (`STH_memorial_event.81`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.90.md) (`STH_memorial_event.90`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.91.md) (`STH_memorial_event.91`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.100.md) (`STH_memorial_event.100`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
