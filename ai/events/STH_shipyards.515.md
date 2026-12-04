# STH_shipyards.515

- **Type:** Event
- **ID:** `STH_shipyards.515`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.515](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.515)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_naval_shipyards_events.txt`

## Trigger Conditions

The event can only fire if:

- Is an Earth story empire OR Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Sth Advanced Shipyard Finish Construction: **yes**
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- **If the following is true:**
  - Is player-controlled
  - **Not:** Global flag *"caretaker_event_in_progress"* is set
  - **Not:** Country flag *"caretaker_event_complete"* is set
  - **Any one of:**
    - **All of:**
      - Is Tng Era: **no**
      - Years passed: more than 200
    - **All of:**
      - Is Tng Era: **yes**
      - Years passed: more than 65
  - **The owner:**
    - **Any Planet Within Border:**
      - Has Carrier Flag: Baku Metaphasic OR Has Carrier Flag: The Badlands OR Has Carrier Flag: Bassen Rift OR Has Carrier Flag: Altamid Planet
- **Then do:**
  - **The owner:**
    - Trigger event [STH_shipyards.516](https://www.stnewhorizons.org/ai/events/STH_shipyards.516.md) after 1 days
    - Trigger event [STH_caretaker.1](https://www.stnewhorizons.org/ai/events/STH_caretaker.1.md) after 7 days (random delay up to 2 days)
- **Otherwise:**
  - **The owner:**
    - Trigger event [STH_shipyards.516](https://www.stnewhorizons.org/ai/events/STH_shipyards.516.md) after 3 days
    - Set country flag *"voyager_utopia"*

## Triggered By (1)

Events that fire this event:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`) - via option 1 "USS Voyager NCC-74656."

## Triggers (2)

Events this event fires:

- [Caretaker Part 1](https://www.stnewhorizons.org/ai/events/STH_caretaker.1.md) (`STH_caretaker.1`) - from the event's own effects (not a specific option)
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.516.md) (`STH_shipyards.516`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`)
- depth 8: [`STH_shipyards.515`](https://www.stnewhorizons.org/ai/events/STH_shipyards.515.md) <- **this event**

## Flags set by this event

`voyager_utopia`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
