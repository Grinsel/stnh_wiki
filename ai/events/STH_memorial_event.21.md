# Memorial

- **Type:** Event
- **ID:** `STH_memorial_event.21`
- **Listed in:** [Events > STH_memorial_event](https://www.stnewhorizons.org/ai/events/groups/sth-memorial-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.21](https://www.stnewhorizons.org/events.html?namespace=STH_memorial_event&selectedEvent=STH_memorial_event.21)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_memorial_event` (faction: generic, category: anomaly, 14 events)
- **Title:** Memorial (text key `STH_memorial_event.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_memorial1` ([image](https://www.stnewhorizons.org/pictures/memorial1.webp))
- **Source file:** `STH_anomaly_memorial.txt`

## Description

While eating with the \[Root.GetFleetName\]'s crew, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has suffered a hallucinatory episode, taking one junior officer hostage and killing another as they tried to intervene.

After being stunned by a responding security team, medical personal have confined the \[Root.Owner.GetCaptainTitle\] to sickbay while an investigation is underway.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_memorial_event.21.a`

### Effects

- **The leader:**
  - Gain trait: **Post-traumatic Stress**
- **The owner:**
  - Gain Trained Officers -1
- ***Behind the scenes:***
  - Trigger event [STH_memorial_event.50](https://www.stnewhorizons.org/ai/events/STH_memorial_event.50.md) after 14 days (random delay up to 4 days)

### Triggers events

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.50.md) (`STH_memorial_event.50`)

## Triggered By (1)

Events that fire this event:

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.2.md) (`STH_memorial_event.2`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.50.md) (`STH_memorial_event.50`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Surface Dilithium Deposits](https://www.stnewhorizons.org/ai/events/STH_memorial_event.1.md) (`STH_memorial_event.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Surface Dilithium Deposits](https://www.stnewhorizons.org/ai/events/STH_memorial_event.1.md) (`STH_memorial_event.1`)
- depth 1: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.2.md) (`STH_memorial_event.2`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.10.md) (`STH_memorial_event.10`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.20.md) (`STH_memorial_event.20`)
- depth 2: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.21.md) (`STH_memorial_event.21`) <- **this event**
- depth 3: [Memorial](https://www.stnewhorizons.org/ai/events/STH_memorial_event.50.md) (`STH_memorial_event.50`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
