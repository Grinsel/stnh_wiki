# STH_galactic_features.103

- **Type:** Event
- **ID:** `STH_galactic_features.103`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.103](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_features_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"altamid_country_start"*
- **If the following is true:**
  - **For any owned planet where:**
    - **The star system:**
      - starbase exists
      - **Not:** Is the same as The root scope -> Capital Star
    - **Starbase:**
      - Has Starbase Size: more than starbase_outpost
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The star system:**
        - starbase exists
        - **Not:** Is the same as The root scope -> Capital Star
      - **Starbase:**
        - Has Starbase Size: more than starbase_outpost
    - **The planet:**
      - **Carrier Event:**
        - Id: STH Galactic Features.104
- **Otherwise:**
  - Trigger event [STH_galactic_features.103](https://www.stnewhorizons.org/ai/events/STH_galactic_features.103.md) after 90 days

## Triggered By (2)

Events that fire this event:

- [`STH_galactic_features.100`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.100.md) - via its own effects (not a specific option)
- [`STH_galactic_features.103`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.103.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_galactic_features.103`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.103.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_features.100`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.100`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.100.md)
- depth 1: [Starship Lost](https://www.stnewhorizons.org/ai/events/STH_galactic_features.102.md) (`STH_galactic_features.102`)
- depth 1: [`STH_galactic_features.103`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.103.md) <- **this event**

## Flags set by this event

`altamid_country_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
