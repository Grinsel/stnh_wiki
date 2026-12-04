# Aggressive Cells Detected

- **Type:** Event
- **ID:** `STH_undine_mechanics.7000`
- **Listed in:** [Events > STH_undine_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-undine-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.7000](https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.7000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_mechanics` (faction: species_8472, category: misc, 14 events)
- **Title:** Aggressive Cells Detected (text key `STH_undine_mechanics.7000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineCells` ([image](https://www.stnewhorizons.org/pictures/undineCells.webp))
- **Source file:** `STH_undine_mechanics_events.txt`

## Description

Initial analysis of Undine biology has alarmed our medical authorities. Their cells are not merely hostile organisms; they behave as a coordinated invasive ecology, capable of corrupting tissue, infrastructure and planetary environments.

Our scientists recommend immediate work on containment protocols before any future contact becomes a planetary emergency.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is Undine Empire: **no**
- Country flag *"sth_undine_cells_detected"* is set
- **Not:** Country flag *"sth_undine_countermeasure_intro_seen"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_undine_countermeasure_intro_seen"*

## Options (1)

1. Begin containment research.

## Option 1 of 1: Begin containment research.

Button text key: `STH_undine_mechanics.7000.a`

### Effects

- Sth Undine Unlock Cell Countermeasure Research Effect: **yes**

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.3.md) (`STH_undine_mechanics.3`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_undine_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.1.md)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.3.md) (`STH_undine_mechanics.3`)
- depth 2: [Aggressive Cells Detected](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.7000.md) (`STH_undine_mechanics.7000`) <- **this event**

## Flags set by this event

`sth_undine_countermeasure_intro_seen`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
