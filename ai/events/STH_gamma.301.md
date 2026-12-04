# STH_gamma.301

- **Type:** Event
- **ID:** `STH_gamma.301`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.301](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.301)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_gamma_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **Not:** Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Remove fleet flag *"gamma_mission_fleet_2"*
  - Set fleet flag *"gamma_mission_fleet_3"*
  - Remove fleet flag *"gamma_mission_2"*
  - Set fleet flag *"gamma_mission_3"*
- Log: \[THIS.GetName\] - Gamma Quadrant Year 3
- **Randomly choose one of:**
  - **15:**
    - *Log: "Gamma - planet survey"*
    - Trigger event [STH_gamma.110](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) after 30 days (random delay up to 10 days)
  - **2:**
    - *Log: "Gamma - Teplan survey"*
    - **Modifier:**
      - `factor = 0`
      - **The owner:**
        - Country flag *"gamma_mission_teplan"* is set
    - Trigger event [STH_gamma.120](https://www.stnewhorizons.org/ai/events/STH_gamma.120.md) after 30 days (random delay up to 10 days)
  - **15:**
    - *Log: "Gamma - Asteroid survey"*
    - **Randomly choose one of:**
      - **25:**
        - **The owner:**
          - Set country flag *"asteroid_abandoned_mine"* (60 days)
      - **25:**
        - **The owner:**
          - Set country flag *"asteroid_abandoned_facility"* (60 days)
      - **25:**
        - **The owner:**
          - Set country flag *"asteroid_abandoned_colony_good"* (60 days)
      - **25:**
        - **The owner:**
          - Set country flag *"asteroid_abandoned_colony_bad"* (60 days)
      - **25:**
        - **The owner:**
          - Set country flag *"asteroid_abandoned_angry"* (60 days)
      - **25:**
        - **The owner:**
          - Set country flag *"asteroid_abandoned_smugglers"* (60 days)
    - Trigger event [STH_gamma.130](https://www.stnewhorizons.org/ai/events/STH_gamma.130.md) (random delay up to 30 days)
  - **15:**
    - *Log: "Gamma - Nebula survey"*
    - Trigger event [STH_gamma.140](https://www.stnewhorizons.org/ai/events/STH_gamma.140.md) (random delay up to 30 days)
  - **15:**
    - *Log: "Gamma - Ambush"*
    - Trigger event [STH_gamma.150](https://www.stnewhorizons.org/ai/events/STH_gamma.150.md) (random delay up to 30 days)
  - **15:**
    - *Log: "Gamma - Trader"*
    - Trigger event [STH_gamma.210](https://www.stnewhorizons.org/ai/events/STH_gamma.210.md) (random delay up to 30 days)
  - **15:**
    - *Log: "Gamma - SOS"*
    - Trigger event [STH_gamma.220](https://www.stnewhorizons.org/ai/events/STH_gamma.220.md) (random delay up to 30 days)
  - **15:**
    - *Log: "Gamma - Tosk"*
    - **Modifier:**
      - `factor = 0`
      - **The owner:**
        - Country flag *"gamma_mission_tosk"* is set
    - Trigger event [STH_gamma.230](https://www.stnewhorizons.org/ai/events/STH_gamma.230.md) (random delay up to 30 days)
  - **15:**
    - *Log: "Gamma - Q Bubble"*
    - **Modifier:**
      - `factor = 0`
      - **The owner:**
        - Country flag *"gamma_mission_quantumbubble"* is set
    - Trigger event [STH_gamma.310](https://www.stnewhorizons.org/ai/events/STH_gamma.310.md) (random delay up to 30 days)

## Triggers (9)

Events this event fires:

- [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`) - from the event's own effects (not a specific option)
- [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.120.md) (`STH_gamma.120`) - from the event's own effects (not a specific option)
- [Unusual Asteroid Detected](https://www.stnewhorizons.org/ai/events/STH_gamma.130.md) (`STH_gamma.130`) - from the event's own effects (not a specific option)
- [`STH_gamma.140`](https://www.stnewhorizons.org/ai/events/STH_gamma.140.md) - from the event's own effects (not a specific option)
- [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.150.md) (`STH_gamma.150`) - from the event's own effects (not a specific option)
- [Karemma Traders](https://www.stnewhorizons.org/ai/events/STH_gamma.210.md) (`STH_gamma.210`) - from the event's own effects (not a specific option)
- [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.220.md) (`STH_gamma.220`) - from the event's own effects (not a specific option)
- [Communications from the Tosk](https://www.stnewhorizons.org/ai/events/STH_gamma.230.md) (`STH_gamma.230`) - from the event's own effects (not a specific option)
- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.310.md) (`STH_gamma.310`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md) <- **this event**

## Flags set by this event

`asteroid_abandoned_angry`, `asteroid_abandoned_colony_bad`, `asteroid_abandoned_colony_good`, `asteroid_abandoned_facility`, `asteroid_abandoned_mine`, `asteroid_abandoned_smugglers`, `gamma_mission_3`, `gamma_mission_fleet_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
