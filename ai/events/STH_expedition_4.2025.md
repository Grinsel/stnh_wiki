# Three Year Mission 1: Distress Call

- **Type:** Event
- **ID:** `STH_expedition_4.2025`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2025](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Distress Call (text key `STH_expedition.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

A distress call has been detected not far from \[sth_expedition_leader_1.GetName\]'s location .

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (3)

1. Dispatch a rescue mission.
2. We cannot spare the ships.
3. This does not concern us.

## Option 1 of 3: Dispatch a rescue mission.

Button text key: `STH_expedition.25.a`

### Effects

- Trigger event [STH_expedition_4.2026](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2026.md) after 3 days

### Triggers events

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2026.md) (`STH_expedition_4.2026`)

## Option 2 of 3: We cannot spare the ships.

Button text key: `STH_expedition.25.b`

### Shows if

The option is only shown if:

- Is Xenophile

### Effects

- Small Fixed Unity Cost: **yes**
- Trigger event [STH_expedition_4.2027](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2027.md) after 2 days

### Triggers events

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2027.md) (`STH_expedition_4.2027`)

## Option 3 of 3: This does not concern us.

Button text key: `STH_expedition.25.c`

### Shows if

The option is only shown if:

- Is not Xenophile

### Effects

- Trigger event [STH_expedition_4.2027](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2027.md) after 2 days

### Triggers events

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2027.md) (`STH_expedition_4.2027`)

## Triggers (2)

Events this event fires:

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2026.md) (`STH_expedition_4.2026`) - from option 1
- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2027.md) (`STH_expedition_4.2027`) - from option 2, option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2025.md) (`STH_expedition_4.2025`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2025.md) (`STH_expedition_4.2025`) <- **this event**
- depth 1: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2026.md) (`STH_expedition_4.2026`)
- depth 1: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2027.md) (`STH_expedition_4.2027`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
