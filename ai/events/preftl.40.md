# preftl.40

- **Type:** Event
- **ID:** `preftl.40`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.40](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.40)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- The source -> The owner exists
- **The source -> The owner:**
  - **Any Situation:**
    - Is Situation Type: Technological Progression
    - **Not:** Has Situation Flag: Had Recent Observation Event

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"observation_event_delay"* = 0
- **Set Variable To Random Value:**
  - Which: Observation Event Delay
  - `min = 900`
  - `max = 1800`
  - Rounded: **yes**
- **The source -> The owner:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - **Set Timed Situation Flag:**
      - Flag: Had Recent Observation Event
      - Days: Root.Observation Event Delay
- Clear Variable: Observation Event Delay

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_building_observation_station`

## Triggered By (1)

Events that fire this event:

- [`fircon.30`](https://www.stnewhorizons.org/ai/events/fircon.30.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`fircon.30`](https://www.stnewhorizons.org/ai/events/fircon.30.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fircon.30`](https://www.stnewhorizons.org/ai/events/fircon.30.md)
- depth 1: [`communications_spread.4`](https://www.stnewhorizons.org/ai/events/communications_spread.4.md)
- depth 1: [`fircon.25`](https://www.stnewhorizons.org/ai/events/fircon.25.md)
- depth 1: [`fircon.5`](https://www.stnewhorizons.org/ai/events/fircon.5.md)
- depth 1: [`preftl.40`](https://www.stnewhorizons.org/ai/events/preftl.40.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
