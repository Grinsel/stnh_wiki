# STH_warpcapable.1

- **Type:** Event
- **ID:** `STH_warpcapable.1`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.1](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `from`
- **Source file:** `STH_warp_capable_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Is a colony
  - **The owner:**
    - Country type is **Warp Capable** OR Country flag *"warpcapable_age"* is set
    - **Not:** Country flag *"talosian_remnant"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Remember this as target *"MyCountry"*
  - **The source -> The owner:**
    - Remember this as target *"warp_cap_contact_empire"*
- **The owner:**
  - Trigger event [STH_warpcapable.2](https://www.stnewhorizons.org/ai/events/STH_warpcapable.2.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_survey_planet`

## Triggers (1)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.2.md) (`STH_warpcapable.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [\[DefiledCountry.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.4016.md) (`anomaly.4016`)
- depth 3: [First Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.2.md) (`STH_warpcapable.2`)
- depth 4: [`STH_warpcapable.1`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.1.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
