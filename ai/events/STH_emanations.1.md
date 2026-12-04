# STH_emanations.1

- **Type:** Event
- **ID:** `STH_emanations.1`
- **Listed in:** [Events > STH_emanations](https://www.stnewhorizons.org/ai/events/groups/sth-emanations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_emanations&selectedEvent=STH_emanations.1](https://www.stnewhorizons.org/events.html?namespace=STH_emanations&selectedEvent=STH_emanations.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_emanations` (faction: generic, category: anomaly, 4 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_anomaly_emanations.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 110
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 20
- Is at peace
- **None of these:**
  - Country flag *"emanations_lanched"* is set
  - Global flag *"emanations_lanched"* is set
- Country flag *"delta_empire"* is set OR Country flag *"gamma_empire"* is set
- Is Borg Empire: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Planet Within Border:**
  - **Where:**
    - **The star system:**
      - **None of the following:**
        - **Any System Planet:**
          - Is the same as The root scope -> The capital planet
    - Planet class is **Class D (Asteroid)**
    - Has deposit
  - Set planet flag *"emanations"* (90 days)
  - Remember this as target *"emanations"*
- **Randomly choose one of:**
  - **65:**
    - **Modifier:**
      - `factor = 1.5`
      - Country flag *"kobali_republic"* is set
    - Trigger event [STH_emanations.2](https://www.stnewhorizons.org/ai/events/STH_emanations.2.md) after 15 days (random delay up to 25 days)
  - **35:**
    - Set country flag *"emanations_lanched"*
    - *Log: "STH_emanations.1 event random chance no show"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (1)

Events this event fires:

- [Unusual readings from an asteroid field](https://www.stnewhorizons.org/ai/events/STH_emanations.2.md) (`STH_emanations.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_emanations.1`](https://www.stnewhorizons.org/ai/events/STH_emanations.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_emanations.1`](https://www.stnewhorizons.org/ai/events/STH_emanations.1.md) <- **this event**
- depth 1: [Unusual readings from an asteroid field](https://www.stnewhorizons.org/ai/events/STH_emanations.2.md) (`STH_emanations.2`)

## Flags set by this event

`emanations`, `emanations_lanched`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
