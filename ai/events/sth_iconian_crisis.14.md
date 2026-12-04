# Iconian Gateway

- **Type:** Event
- **ID:** `sth_iconian_crisis.14`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.14](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.14)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Iconian Gateway (text key `sth_iconian_crisis.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconianGateway` ([image](https://www.stnewhorizons.org/pictures/iconianGateway.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

Entering the final room, \[Leader.GetName\] quickly identifies the central object of the room, a large gateway with different locations clearly visible flashing through. This can only be an Iconian Gateway, the gateway spins through locations faster and faster until suddenly it goes dark. Moving to the console, nothing the away team can do will bring the gateway back to life, leaving the team with nothing to do but prepare the area for a full research team.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Investigate this structure.

## Option 1 of 1: Investigate this structure.

Button text key: `sth_iconian_crisis.10.a`

### Effects

- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research
- **The source -> The planet:**
  - **If the following is true:**
    - **Not:** Has deposit **Iconian Gateway**
  - **Then do:**
    - Add deposit: **Iconian Gateway**
  - Apply modifier **"Archaeological Breakthrough"** for 600 days
- ***Behind the scenes:***
  - **If the following is true:**
    - **Not:** Global flag *"iconian_investigation_01"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_01"*
    - **The owner:**
      - Set country flag *"iconian_investigation_01"*
    - **Randomly choose one of:**
      - **10:**
        - Set global flag *"iconian_investigation_next_stage"*
      - **90:**
  - **Otherwise, if:**
    - **Not:** Global flag *"iconian_investigation_02"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_02"*
    - **The owner:**
      - Set country flag *"iconian_investigation_02"*
    - **Randomly choose one of:**
      - **30:**
        - Set global flag *"iconian_investigation_next_stage"*
      - **70:**
  - **Otherwise, if:**
    - **Not:** Global flag *"iconian_investigation_03"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_03"*
    - **The owner:**
      - Set country flag *"iconian_investigation_03"*
    - **Randomly choose one of:**
      - **50:**
        - Set global flag *"iconian_investigation_next_stage"*
      - **50:**
  - **Otherwise, if:**
    - **Not:** Global flag *"iconian_investigation_04"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_04"*
    - **The owner:**
      - Set country flag *"iconian_investigation_04"*
    - **Randomly choose one of:**
      - **80:**
        - Set global flag *"iconian_investigation_next_stage"*
      - **20:**
  - **Otherwise, if:**
    - **Not:** Global flag *"iconian_investigation_05"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_05"*
    - **The owner:**
      - Set country flag *"iconian_investigation_05"*
    - **Randomly choose one of:**
      - **90:**
        - Set global flag *"iconian_investigation_next_stage"*
      - **10:**
  - **If the following is true:**
    - Global flag *"iconian_investigation_next_stage"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_05"*
    - **The owner:**
      - Set country flag *"iconian_investigation_05"*
    - **Pick a random country:**
      - **Where:**
        - Country flag *"iconian_crisis_starting_country"* is set
      - Trigger event [sth_iconian_crisis.30](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md) after 10 days (random delay up to 5 days)

### Triggers events

- [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md)

### Flags set

`iconian_investigation_01`, `iconian_investigation_02`, `iconian_investigation_03`, `iconian_investigation_04`, `iconian_investigation_05`, `iconian_investigation_next_stage`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggers (1)

Events this event fires:

- [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.14.md) (`sth_iconian_crisis.14`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.14.md) (`sth_iconian_crisis.14`) <- **this event**
- depth 1: [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md)
- depth 2: [Concerning Activity at Iconian Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.32.md) (`sth_iconian_crisis.32`)
- depth 2: [Signal vanishes without a trace](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.18.md) (`sth_iconian_crisis.18`)
- depth 2: [An Iconian Site!](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.21.md) (`sth_iconian_crisis.21`)
- depth 2: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.26.md) (`sth_iconian_crisis.26`)
- depth 2: [`sth_iconian_crisis.27`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.27.md)

## Flags set by this event

`iconian_investigation_01`, `iconian_investigation_02`, `iconian_investigation_03`, `iconian_investigation_04`, `iconian_investigation_05`, `iconian_investigation_next_stage`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
