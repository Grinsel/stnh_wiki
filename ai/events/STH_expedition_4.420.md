# STH_expedition_4.420

- **Type:** Event
- **ID:** `STH_expedition_4.420`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.420](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.420)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_events_4.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"STH_expedition_flag_year_2"*
- Set country flag *"STH_expedition_flag_year_3"* (500 days)
- **Randomly choose one of:**
  - **25:**
    - *Log: "STH_expedition - Flag planet survey Y3"*
    - **Randomly choose one of:**
      - **33:**
        - Set country flag *"STH_expedition_flag_year_1"* (30 days)
      - **33:**
        - Set country flag *"STH_expedition_flag_year_2"* (30 days)
      - **33:**
        - Set country flag *"STH_expedition_flag_year_3"* (30 days)
    - Trigger event [STH_expedition_4.430](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md)
  - **25:**
    - *Log: "SHT_expedition - Flag ancient Knowledge Y3"*
    - Trigger event [STH_expedition_4.480](https://www.stnewhorizons.org/ai/events/STH_expedition_4.480.md)
  - **25:**
    - *Log: "STH_expedition - Flag attack Y3"*
    - Trigger event [STH_expedition_4.481](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md)
  - **25:**
    - *Log: "STH_expedition - Flag Trader Y3"*
    - Trigger event [STH_expedition_4.486](https://www.stnewhorizons.org/ai/events/STH_expedition_4.486.md)
  - **25:**
    - *Log: "STH_expedition - Recovery Y3"*
    - Trigger event [STH_expedition_4.487](https://www.stnewhorizons.org/ai/events/STH_expedition_4.487.md)

## Triggers (5)

Events this event fires:

- [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`) - from the event's own effects (not a specific option)
- [Flagship 3-Year Mission Year 3: Knowledge](https://www.stnewhorizons.org/ai/events/STH_expedition_4.480.md) (`STH_expedition_4.480`) - from the event's own effects (not a specific option)
- [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`) - from the event's own effects (not a specific option)
- [Three Year Mission 3: Trader Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.486.md) (`STH_expedition_4.486`) - from the event's own effects (not a specific option)
- [Three Year Mission 2: Mission from Lead Scientists](https://www.stnewhorizons.org/ai/events/STH_expedition_4.487.md) (`STH_expedition_4.487`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md) <- **this event**

## Flags set by this event

`STH_expedition_flag_year_1`, `STH_expedition_flag_year_2`, `STH_expedition_flag_year_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
