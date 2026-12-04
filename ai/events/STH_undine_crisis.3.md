# Fluidic Space

- **Type:** Event
- **ID:** `STH_undine_crisis.3`
- **Listed in:** [Events > STH_undine_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-undine-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.3](https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_crisis` (faction: species_8472, category: crisis, 17 events)
- **Title:** Fluidic Space (text key `STH_undine_crisis.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineBorg1` ([image](https://www.stnewhorizons.org/pictures/undineBorg1.webp))
- **Source file:** `STH_undine_crisis.txt`

## Description

Research into opening a portal to Fluidic Space continues, however the resource requirements have grown substantially. Progress requires a large investment from the Collective's energy reserves.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Options (3)

1. Proceed.
2. Review in 720 cycles.
3. Terminate the research.

## Option 1 of 3: Proceed.

Button text key: `STH_undine_crisis.3.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 1000

### Effects

- **The owner:**
  - Huge Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - **Not:** Is Country: Root
    - Trigger event [STH_undine_crisis.4](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.4.md) after 28 days (random delay up to 7 days)
  - Trigger event [STH_undine_crisis.5](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) after 360 days (random delay up to 180 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.4.md) (`STH_undine_crisis.4`)
- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) (`STH_undine_crisis.5`)

## Option 2 of 3: Review in 720 cycles.

Button text key: `STH_undine_crisis.3.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_undine_crisis.3](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.3.md) after 720 days (random delay up to 28 days)

### Triggers events

- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.3.md) (`STH_undine_crisis.3`)

## Option 3 of 3: Terminate the research.

Button text key: `STH_undine_crisis.3.c`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered By (2)

Events that fire this event:

- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.1.md) (`STH_undine_crisis.1`) - via option 2 "Proceed."
- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.3.md) (`STH_undine_crisis.3`) - via option 2 "Review in 720 cycles."

## Triggers (3)

Events this event fires:

- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.3.md) (`STH_undine_crisis.3`) - from option 2
- [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.4.md) (`STH_undine_crisis.4`) - from option 1
- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) (`STH_undine_crisis.5`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.1.md) (`STH_undine_crisis.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.1.md) (`STH_undine_crisis.1`)
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.2.md) (`STH_undine_crisis.2`)
- depth 1: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.3.md) (`STH_undine_crisis.3`) <- **this event**
- depth 2: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.4.md) (`STH_undine_crisis.4`)
- depth 2: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) (`STH_undine_crisis.5`)
- depth 3: [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.6.md) (`STH_undine_crisis.6`)
- depth 3: [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.7.md) (`STH_undine_crisis.7`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
