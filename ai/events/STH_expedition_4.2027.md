# Three Year Mission 1: Distress Call

- **Type:** Event
- **ID:** `STH_expedition_4.2027`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2027](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2027)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Distress Call (text key `STH_expedition.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

While not every distress call can be answered, each failure to respond to incidents reflects poorly on the \[Root.GetName\]'s reputation is this part of space.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. Continue the mission.

## Option 1 of 1: Continue the mission.

Button text key: `STH_expedition.27.a`

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2025.md) (`STH_expedition_4.2025`) - via option 2 "We cannot spare the ships.", option 3 "This does not concern us."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2025.md) (`STH_expedition_4.2025`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2025.md) (`STH_expedition_4.2025`)
- depth 1: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2026.md) (`STH_expedition_4.2026`)
- depth 1: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2027.md) (`STH_expedition_4.2027`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
