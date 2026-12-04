# sth_pulse.2051

- **Type:** Event
- **ID:** `sth_pulse.2051`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2051](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2051)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_pulse_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** The leader exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - **Resource Stockpile Compare:**
      - Resource: Unity
      - Value: at least 1
  - **Then do:**
    - **Random Pool Leader:**
      - **Where:**
        - Is Stnh Commander: **yes**
        - **Not:** Leader flag *"sth_leader_hired"* is set
      - **Weights:**
        - `base = 1`
        - **Modifier:**
          - `factor = 10`
          - Is Hero: **yes**
        - **Modifier:**
          - `factor = 10`
          - Is Named Leader: **yes**
      - Transfer ownership to: The previous scope
      - Set leader flag *"sth_leader_hired"*
      - **Two scopes back:**
        - Assign leader: The previous scope
      - **Two scopes back:**
        - **If the following is true:**
          - The leader exists
          - **The leader:**
            - Leader flag *"sth_leader_hired"* is set
        - **Then do:**
          - **The owner:**
            - Gain Unity -1
          - **The leader:**
            - **Fire On Action:**
              - On Action: On Leader Assigned

## Triggered By (1)

Events that fire this event:

- [`sth_pulse.2050`](https://www.stnewhorizons.org/ai/events/sth_pulse.2050.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_pulse.2050`](https://www.stnewhorizons.org/ai/events/sth_pulse.2050.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_pulse.2050`](https://www.stnewhorizons.org/ai/events/sth_pulse.2050.md)
- depth 1: [`sth_pulse.2051`](https://www.stnewhorizons.org/ai/events/sth_pulse.2051.md) <- **this event**

## Flags set by this event

`sth_leader_hired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
