# Anomalous Chronometric Signal

- **Type:** Event
- **ID:** `STH_borg_story.250`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.250](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.250)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Anomalous Chronometric Signal (text key `STH_borg_story.250.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgSphere1` ([image](https://www.stnewhorizons.org/pictures/borgSphere1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

An anomalous signal has been detected from \[mysterious_borg_drone_star.solar_system.GetBorgCoordinates\]. Source: Borg proximity transceiver. Chronometric node synchronization offset: +\[Root.future_year_offset\] solar cycles. Conclusion: Temporal displacement. Attempting to establish interlink. Error. Failure. Link terminated by target.

Override current subcommand task. New priority: Acquire future technological distinctiveness. Standby paradox correction algorithms. Activate tactical asset. Dispatch to signal source and assimilate. Comply.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random System Within Border:**
  - **Where:**
    - Is Capital System: **no**
    - **Any one of:**
      - **Any Neighbor System:**
        - **Not:** Is owned by The root scope
      - **Distance:**
        - Source: Root.Capital Scope
        - +5 Min Jumps
  - **The star:**
    - Remember this as target *"mysterious_borg_drone_star"*
- **If the following is true:**
  - **Not:** Target "mysterious borg drone star" exists
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - Is Capital System: **no**
      - **Distance:**
        - Source: Root.Capital Scope
        - +5 Min Jumps
        - +6 Max Jumps
    - **The star:**
      - Remember this as target *"mysterious_borg_drone_star"*
- Generate Stored Random Number: **yes**
- Set variable *"random_year_offset"* = stored_random_number
- **Modulo Variable:**
  - Which: Random Year Offset
  - `value = 100`
- **Export Trigger Value To Variable:**
  - Trigger: Years Passed
  - Variable: Years Since Start
- Set variable *"future_year_offset"* = 650
- Set variable *"future_year_offset"* = random_year_offset
- **Subtract Variable:**
  - Which: Future Year Offset
  - Value: Years Since Start

## Options (1)

1. Our future will adapt to serve our present.

## Option 1 of 1: Our future will adapt to serve our present.

Button text key: `STH_borg_story.250.a`

### Effects

- **Enable special project:**
  - Name: Assimilate Displaced Technology
  - Location: Event Target:Mysterious Borg Drone Star

## Triggered By (1)

Events that fire this event:

- [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md)
- depth 1: [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`)
- depth 1: [Anomalous Chronometric Signal](https://www.stnewhorizons.org/ai/events/STH_borg_story.250.md) (`STH_borg_story.250`) <- **this event**
- depth 1: [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1021.md) (`STH_technology.1021`)
- depth 1: [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) (`STH_technology.1022`)
- depth 1: [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) (`STH_technology.1023`)
- depth 2: [`STH_borg.6`](https://www.stnewhorizons.org/ai/events/STH_borg.6.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
