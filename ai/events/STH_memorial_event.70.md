# Memorial

- **Type:** Event
- **ID:** `STH_memorial_event.70`
- **Listed in:** [Events > STH_memorial_event](https://www.stnewhorizons.org/ai/events/groups/sth-memorial-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.70](https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_memorial_event` (faction: generic, category: anomaly, 14 events)
- **Title:** Memorial (text key `STH_memorial_event.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_memorial3` ([image](https://www.stnewhorizons.org/pictures/memorial3.webp))
- **Source file:** `STH_anomaly_memorial.txt`

## Description

The monument on \[From.GetName\] has finally failed, powering down harmlessly. With it goes the memory of the alien colonists massacred several centuries prior.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Has deposit **Faulty Tarakis Monument**

## Options (2)

1. Unfortunate.
2. And not too soon.

## Option 1 of 2: Unfortunate.

Button text key: `STH_memorial_event.70.a`

### Effects

- **The source:**
  - Remove deposit: **Faulty Tarakis Monument**
  - Add deposit: **Destroyed Tarakis Monument**

## Option 2 of 2: And not too soon.

Button text key: `STH_memorial_event.70.b`

### Effects

- **The source:**
  - Remove deposit: **Faulty Tarakis Monument**
  - Add deposit: **Destroyed Tarakis Monument**

## Triggered By (1)

Events that fire this event:

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.60.md) (`STH_memorial_event.60`) - via option 1 "Leave the monument alone."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.60.md) (`STH_memorial_event.60`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.60.md) (`STH_memorial_event.60`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.70.md) (`STH_memorial_event.70`) <- **this event**
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.71.md) (`STH_memorial_event.71`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.80.md) (`STH_memorial_event.80`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.81.md) (`STH_memorial_event.81`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.90.md) (`STH_memorial_event.90`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.91.md) (`STH_memorial_event.91`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.100.md) (`STH_memorial_event.100`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
