# Assimilation Failure

- **Type:** Event
- **ID:** `STH_undine_crisis.521`
- **Listed in:** [Events > STH_undine_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-undine-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.521](https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.521)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_crisis` (faction: species_8472, category: crisis, 17 events)
- **Title:** Assimilation Failure (text key `STH_undine_crisis.521.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineCells` ([image](https://www.stnewhorizons.org/pictures/undineCells.webp))
- **Source file:** `STH_undine_crisis.txt`

## Description

Distinctiveness: Fluidic Space Reef Sample

Status: Resistant

Antibody immune response from sample preventing assimilation. All nanoprobes destroyed upon invasion of host body. Further analysis is required to determine necessary adaptations. Commit additional research nodes to this task.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Country flag *"exploredFluidicSpace"* is set
- Country flag *"secondFluidicSpaceDiscovery"* is set

## Options (3)

1. Allocate research nodes.
2. Review in 180 cycles.
3. Abort research.

## Option 1 of 3: Allocate research nodes.

Button text key: `STH_undine_crisis.521.a`

### Requires

The option can only be picked if:

- Has Physics Research: Amount: at least 5000
- Has Society Research: Amount: at least 5000
- Has Engineering Research: Amount: at least 5000

### Effects

- **Add Stored Research:**
  - Type: Physics
  - `amount = -5000`
- **Add Stored Research:**
  - Type: Society
  - `amount = -5000`
- **Add Stored Research:**
  - Type: Engineering
  - `amount = -5000`
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_undine_crisis.521](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.521.md) after 120 days (random delay up to 60 days)
    - **30:**
      - Trigger event [STH_undine_crisis.522](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.522.md) after 120 days (random delay up to 60 days)

### Triggers events

- [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.521.md) (`STH_undine_crisis.521`)
- [Assimilation Success](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.522.md) (`STH_undine_crisis.522`)

## Option 2 of 3: Review in 180 cycles.

Button text key: `STH_undine_crisis.521.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_undine_crisis.521](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.521.md) after 180 days

### Triggers events

- [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.521.md) (`STH_undine_crisis.521`)

## Option 3 of 3: Abort research.

Button text key: `STH_undine_crisis.521.c`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered By (1)

Events that fire this event:

- [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.521.md) (`STH_undine_crisis.521`) - via option 1 "Allocate research nodes.", option 2 "Review in 180 cycles."

## Triggers (2)

Events this event fires:

- [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.521.md) (`STH_undine_crisis.521`) - from option 1, option 2
- [Assimilation Success](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.522.md) (`STH_undine_crisis.522`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.521.md) (`STH_undine_crisis.521`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Assimilation Failure](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.521.md) (`STH_undine_crisis.521`) <- **this event**
- depth 1: [Assimilation Success](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.522.md) (`STH_undine_crisis.522`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
