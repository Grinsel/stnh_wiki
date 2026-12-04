# STH_babel.1

- **Type:** Event
- **ID:** `STH_babel.1`
- **Listed in:** [Events > STH_babel](https://www.stnewhorizons.org/ai/events/groups/sth-babel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.1](https://www.stnewhorizons.org/events.html?namespace=STH_babel&selectedEvent=STH_babel.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_babel` (faction: generic, category: misc, 16 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_babel_events.txt`

## Trigger Conditions

The event can only fire if:

- Sth Random Maps: **no**
- Sth Botf Map: **no**
- Is Tng Era: **no**
- Years passed: more than 14
- Country flag *"federation_founder"* is set
- **For any country where:**
  - Country flag *"united_earth"* is set
  - **None of these:**
    - Is at war with Target "andorian empire"
    - Is at war with Target "vulcan high command"
    - Is at war with Target "tellarian technocracy"
- **For any country where:**
  - Country flag *"andorian_empire"* is set
  - **None of these:**
    - Is at war with Target "united earth"
    - Is at war with Target "vulcan high command"
    - Is at war with Target "tellarian technocracy"
- **For any country where:**
  - Is a Vulcan story empire
  - **None of these:**
    - Is at war with Target "united earth"
    - Is at war with Target "andorian empire"
    - Is at war with Target "tellarian technocracy"
- **For any country where:**
  - Country flag *"tellarian_technocracy"* is set
  - **None of these:**
    - Is at war with Target "united earth"
    - Is at war with Target "andorian empire"
    - Is at war with Target "vulcan high command"
- **Not:** Global flag *"federation_in_progress"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_babel.11](https://www.stnewhorizons.org/ai/events/STH_babel.11.md)
- Set country flag *"babel_conference_occurred"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (4)

Events that fire this event:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/sth_start.102.md) (`sth_start.102`) - via option 1 "Ensure the formation of the UFP."
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 13 "Canon Mode - OFF."
- [Drones destroyed](https://www.stnewhorizons.org/ai/events/STH_war_story.23.md) (`STH_war_story.23`) - via option 1 "Understood."
- [Drones destroyed](https://www.stnewhorizons.org/ai/events/STH_war_story.26.md) (`STH_war_story.26`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [`STH_babel.1`](https://www.stnewhorizons.org/ai/events/STH_babel.1.md) <- **this event**

## Flags set by this event

`babel_conference_occurred`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
