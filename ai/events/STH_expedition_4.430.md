# Flagship 3-Year Mission Year 1: Planet Survey

- **Type:** Event
- **ID:** `STH_expedition_4.430`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.430](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.430)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 1: Planet Survey (text key `STH_expedition.430.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theAndroid1` ([image](https://www.stnewhorizons.org/pictures/theAndroid1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Our long range probes have identified a planet that deserves a closer look. Our scientists recommend an in depth survey of the planet to see what mysteries that can be uncovered. Our science teams are excited to get the mission off to an interesting start.

## Description variant 2 of 3

Our expedition has passed a solar system which contains an interesting M-Class planet, our chief scientist has asked that it be given a closer look.

## Description variant 3 of 3

\[sth_expedition_Leader_flag.GetName\] has identified a rare planet on long range scans that could use a closer look. Our scientists recommend an in depth survey of the planet to see what mysteries that can be uncovered.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (3)

1. Set a course.
2. Let's investigate.
3. We shall investigate.

## Option 1 of 3: Set a course.

Button text key: `STH_expedition.430.a`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_flag_year_1"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_expedition_4.431](https://www.stnewhorizons.org/ai/events/STH_expedition_4.431.md) after 3 days
    - **10:**
      - Trigger event [STH_expedition_4.432](https://www.stnewhorizons.org/ai/events/STH_expedition_4.432.md) after 3 days

### Triggers events

- [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.431.md) (`STH_expedition_4.431`)
- [Flagship 3-Year Mission: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.432.md) (`STH_expedition_4.432`)

## Option 2 of 3: Let's investigate.

Button text key: `STH_expedition.430.b`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_flag_year_2"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_expedition_4.431](https://www.stnewhorizons.org/ai/events/STH_expedition_4.431.md) after 3 days
    - **60:**
      - Trigger event [STH_expedition_4.432](https://www.stnewhorizons.org/ai/events/STH_expedition_4.432.md) after 3 days

### Triggers events

- [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.431.md) (`STH_expedition_4.431`)
- [Flagship 3-Year Mission: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.432.md) (`STH_expedition_4.432`)

## Option 3 of 3: We shall investigate.

Button text key: `STH_expedition.430.c`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_flag_year_3"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_expedition_4.431](https://www.stnewhorizons.org/ai/events/STH_expedition_4.431.md) after 3 days
    - **50:**
      - Trigger event [STH_expedition_4.432](https://www.stnewhorizons.org/ai/events/STH_expedition_4.432.md) after 3 days

### Triggers events

- [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.431.md) (`STH_expedition_4.431`)
- [Flagship 3-Year Mission: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.432.md) (`STH_expedition_4.432`)

## Triggered By (3)

Events that fire this event:

- [`STH_expedition_4.410`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.410.md) - via its own effects (not a specific option)
- [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md) - via its own effects (not a specific option)
- [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.431.md) (`STH_expedition_4.431`) - from option 1, option 2, option 3
- [Flagship 3-Year Mission: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.432.md) (`STH_expedition_4.432`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
