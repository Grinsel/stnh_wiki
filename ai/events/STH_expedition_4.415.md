# STH_expedition_4.415

- **Type:** Event
- **ID:** `STH_expedition_4.415`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.415](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.415)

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

- Remove country flag *"STH_expedition_flag_year_1"*
- Set country flag *"STH_expedition_flag_year_2"* (500 days)
- **Randomly choose one of:**
  - **20:**
    - *Log: "STH_expedition - Flag Lonely Amongst us Y2"*
    - Trigger event [STH_expedition_4.455](https://www.stnewhorizons.org/ai/events/STH_expedition_4.455.md)
  - **20:**
    - *Log: "STH_expedition - Flag primative culture Y2"*
    - Trigger event [STH_expedition_4.465](https://www.stnewhorizons.org/ai/events/STH_expedition_4.465.md)
  - **20:**
    - *Log: "STH_expedition - Flag The Hunted Y2"*
    - Trigger event [STH_expedition_4.471](https://www.stnewhorizons.org/ai/events/STH_expedition_4.471.md)
  - **10:**
    - *Log: "STH_expedition - planet survey Y2"*
    - **Randomly choose one of:**
      - **33:**
        - Set country flag *"STH_expedition_flag_year_1"* (10 days)
      - **33:**
        - Set country flag *"STH_expedition_flag_year_2"* (10 days)
      - **33:**
        - Set country flag *"STH_expedition_flag_year_3"* (10 days)
    - Trigger event [STH_expedition_4.430](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md)
  - **20:**
    - *Log: "STH_expedition - Flag Holodeck moriarty Y2"*
    - **Modifier:**
      - `factor = 0`
      - Country flag *"expo_mission_in_a_bottle"* is set
    - Trigger event [STH_expedition_4.476](https://www.stnewhorizons.org/ai/events/STH_expedition_4.476.md)

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 1: First Contact](https://www.stnewhorizons.org/ai/events/STH_expedition_4.433.md) (`STH_expedition_4.433`) - via option 1 "Send our diplomats."

## Triggers (5)

Events this event fires:

- [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`) - from the event's own effects (not a specific option)
- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.455.md) (`STH_expedition_4.455`) - from the event's own effects (not a specific option)
- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.465.md) (`STH_expedition_4.465`) - from the event's own effects (not a specific option)
- [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.471.md) (`STH_expedition_4.471`) - from the event's own effects (not a specific option)
- [`STH_expedition_4.476`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.476.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md) <- **this event**

## Flags set by this event

`STH_expedition_flag_year_1`, `STH_expedition_flag_year_2`, `STH_expedition_flag_year_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
