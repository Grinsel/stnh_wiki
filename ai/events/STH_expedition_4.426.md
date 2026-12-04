# STH_expedition_4.426

- **Type:** Event
- **ID:** `STH_expedition_4.426`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.426](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.426)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_events_4.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Expedition Random Event Cooldown

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is Situation Type: Expedition to the Lembatta Cluster
- **Then do:**
  - **The owner:**
    - Set country flag *"situation_expedition_lembatta_star_cluster_temp"* (10 days)
- **The owner:**
  - **Randomly choose one of:**
    - **25:**
      - *Log: "STH_expedition - Meet New Empire"*
      - Trigger event [STH_expedition_4.500](https://www.stnewhorizons.org/ai/events/STH_expedition_4.500.md)
    - **25:**
      - *Log: "SHT_expedition - Intrude into Space"*
      - Trigger event [STH_expedition_4.510](https://www.stnewhorizons.org/ai/events/STH_expedition_4.510.md)
    - **25:**
      - *Log: "Settle Dispute"*
      - Trigger event [STH_expedition_4.520](https://www.stnewhorizons.org/ai/events/STH_expedition_4.520.md)
    - **25:**
      - *Log: "STH_expedition - Recover intel"*
      - **Randomly choose one of:**
        - **33:**
          - Set country flag *"STH_expedition_4_530_a"* (10 days)
        - **33:**
          - Set country flag *"STH_expedition_4_530_b"* (10 days)
        - **33:**
          - Set country flag *"STH_expedition_4_530_c"* (10 days)
      - Trigger event [STH_expedition_4.530](https://www.stnewhorizons.org/ai/events/STH_expedition_4.530.md)
- **Set Timed Situation Flag:**
  - Flag: Expedition Random Event Cooldown
  - `days = 90`

## Triggers (4)

Events this event fires:

- [New Empire Discovered!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.500.md) (`STH_expedition_4.500`) - from the event's own effects (not a specific option)
- [Ship Approaching](https://www.stnewhorizons.org/ai/events/STH_expedition_4.510.md) (`STH_expedition_4.510`) - from the event's own effects (not a specific option)
- [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.520.md) (`STH_expedition_4.520`) - from the event's own effects (not a specific option)
- [Intelligence Report Received](https://www.stnewhorizons.org/ai/events/STH_expedition_4.530.md) (`STH_expedition_4.530`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md) <- **this event**
- depth 1: [New Empire Discovered!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.500.md) (`STH_expedition_4.500`)
- depth 1: [Ship Approaching](https://www.stnewhorizons.org/ai/events/STH_expedition_4.510.md) (`STH_expedition_4.510`)
- depth 1: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.520.md) (`STH_expedition_4.520`)
- depth 1: [Intelligence Report Received](https://www.stnewhorizons.org/ai/events/STH_expedition_4.530.md) (`STH_expedition_4.530`)
- depth 2: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.511.md) (`STH_expedition_4.511`)
- depth 2: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.521.md) (`STH_expedition_4.521`)
- depth 3: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.512.md) (`STH_expedition_4.512`)
- depth 3: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.513.md) (`STH_expedition_4.513`)
- depth 3: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.514.md) (`STH_expedition_4.514`)
- depth 3: [Diplomatic Conference.](https://www.stnewhorizons.org/ai/events/STH_expedition_4.522.md) (`STH_expedition_4.522`)
- depth 3: [Diplomatic Conference Rejected](https://www.stnewhorizons.org/ai/events/STH_expedition_4.523.md) (`STH_expedition_4.523`)
- depth 4: [Diplomatic Conference Rejected](https://www.stnewhorizons.org/ai/events/STH_expedition_4.524.md) (`STH_expedition_4.524`)
- depth 4: [Diplomatic Conference Rejected](https://www.stnewhorizons.org/ai/events/STH_expedition_4.525.md) (`STH_expedition_4.525`)
- depth 4: [Diplomatic Conference Accepted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.526.md) (`STH_expedition_4.526`)
- depth 4: [Diplomatic Conference Accepted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.527.md) (`STH_expedition_4.527`)
- depth 5: [Diplomatic Success](https://www.stnewhorizons.org/ai/events/STH_expedition_4.528.md) (`STH_expedition_4.528`)
- depth 5: [Diplomatic Failure](https://www.stnewhorizons.org/ai/events/STH_expedition_4.529.md) (`STH_expedition_4.529`)

## Flags set by this event

`situation_expedition_lembatta_star_cluster_temp`, `STH_expedition_4_530_a`, `STH_expedition_4_530_b`, `STH_expedition_4_530_c`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
