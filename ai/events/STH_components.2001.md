# STH_components.2001

- **Type:** Event
- **ID:** `STH_components.2001`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2001](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_component_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"ship_boarding_mechanic_disabled"* is set
- **The source:**
  - **The source:**
    - **Not:** Fleet flag *"boarding_underway"* is set
    - The source exists
    - **The source:**
      - **Not:** Fleet flag *"boarding_underway"* is set
- Uses Boarding Mechanic: **yes**
- **The source:**
  - **The source:**
    - **For any owned ship where:**
      - Has Boarding Component:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"combat_owner"*
- **The source:**
  - **The source:**
    - Remember this as target *"invading_fleet"*
    - **Pick a random owned ship:**
      - **Where:**
        - Has Boarding Component: **yes**
      - Remember this as target *"invading_ship"*
- **The source:**
  - **The source:**
    - **The source:**
      - Remember this as target *"boarded_fleet"*
      - **Pick a random owned ship:**
        - **Where:**
          - Ship class is **Military Ship**
        - Remember this as target *"boarded_ship"*
        - **Set Timed Ship Flag:**
          - Flag: Boarding Started
          - `days = 1`
        - Trigger event [STH_components.2002](https://www.stnewhorizons.org/ai/events/STH_components.2002.md) (random delay up to 10 days)
- **If the following is true:**
  - **The source:**
    - **The source:**
      - **The source:**
        - **For any owned ship where:**
          - Ship flag *"boarding_started"* is set
- **Then do:**
  - Trigger event [STH_components.2003](https://www.stnewhorizons.org/ai/events/STH_components.2003.md) after 5 days (random delay up to 10 days)
  - **The source:**
    - **The source:**
      - **Set Timed Fleet Flag:**
        - Flag: Boarding Underway
        - `days = 20`
      - **The source:**
        - **Set Timed Fleet Flag:**
          - Flag: Boarding Underway
          - `days = 20`

## Triggered By (1)

Events that fire this event:

- [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md) - from the event's own effects (not a specific option)
- [Ship Boarding in Process](https://www.stnewhorizons.org/ai/events/STH_components.2003.md) (`STH_components.2003`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md)
- depth 1: [`STH_components.2001`](https://www.stnewhorizons.org/ai/events/STH_components.2001.md) <- **this event**

## Flags set by this event

`boarding_started`, `boarding_underway`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
