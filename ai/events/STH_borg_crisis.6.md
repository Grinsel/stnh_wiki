# Borg Invasion

- **Type:** Event
- **ID:** `STH_borg_crisis.6`
- **Listed in:** [Events > STH_borg_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-borg-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.6](https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_crisis` (faction: borg, category: crisis, 14 events)
- **Title:** Borg Invasion (text key `STH_borg_crisis.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_transwarpCorridor` ([image](https://www.stnewhorizons.org/pictures/transwarpCorridor.webp))
- **Source file:** `STH_borg_crisis.txt`

## Description

A large cube shaped vessel has been detected emerging from a transwarp anomaly across \[From.GetName\] space. Energy bursts consistent with high yield subspace munitions have been observed, suggesting ongoing combat between these invaders and the \[From.GetName\].

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_borg_crisis.6.a`

## Triggered By (1)

Events that fire this event:

- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`) - via option 1 "Send a small exploratory fleet.", option 2 "Send a large exploratory fleet."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`)
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.2.md) (`STH_borg_crisis.2`)
- depth 1: [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`)
- depth 1: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`)
- depth 2: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.4.md) (`STH_borg_crisis.4`)
- depth 2: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`)
- depth 3: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.6.md) (`STH_borg_crisis.6`) <- **this event**
- depth 3: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.8.md) (`STH_borg_crisis.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
