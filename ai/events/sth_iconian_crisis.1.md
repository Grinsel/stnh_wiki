# sth_iconian_crisis.1

- **Type:** Event
- **ID:** `sth_iconian_crisis.1`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.1](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_iconian_events.txt`

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Global flag *"iconian_crisis_started"* is set
  - Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set
- Is player-controlled
- Are Crisis Allowed: **yes**
- Are Story Events Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 192
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 96
- **For any owned planet where:**
  - **Any one of:**
    - **The planet:**
      - Has Carrier Flag: Iconian Gateway Planet
    - Has deposit **Iconia Ruins**
    - Has deposit **Iconian Gateway**
    - Has deposit **Iconian Ruins**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"iconian_crisis_starting_country"*
- **For every owned planet:**
  - **Where:**
    - **Any one of:**
      - **The planet:**
        - Has Carrier Flag: Iconian Gateway Planet
      - Has deposit **Iconia Ruins**
      - Has deposit **Iconian Gateway**
      - Has deposit **Iconian Ruins**
  - **The planet:**
    - Set Carrier Flag: Sth Iconian Planet Selected
  - **Randomly choose one of:**
    - **20:**
      - **Modifier:**
        - `factor = 100`
        - **The planet:**
          - Has Carrier Flag: Iconian Gateway Planet
      - Create Archaeological Site: Mysterious signal from Iconian Ruins
      - **The planet:**
        - Set Carrier Flag: Sth Iconian Planet Selected
    - **20:**
      - **Modifier:**
        - `factor = 100`
        - **The planet:**
          - Has Carrier Flag: Iconian Gateway Planet
      - Create Archaeological Site: Seismic Activity Detected
      - **The planet:**
        - Set Carrier Flag: Sth Iconian Planet Selected
    - **20:**
      - **Modifier:**
        - `factor = 100`
        - Has Carrier Flag: Iconian Gateway Planet
      - Create Archaeological Site: Potential Iconian Site Found
      - **The planet:**
        - Set Carrier Flag: Sth Iconian Planet Selected
    - **20:**
      - **Modifier:**
        - `factor = 100`
        - Has Carrier Flag: Iconian Gateway Planet
      - Create Archaeological Site: Ancient Ruins Found
      - **The planet:**
        - Set Carrier Flag: Sth Iconian Planet Selected
    - **20:**
  - **The owner:**
    - Trigger event [sth_iconian_crisis.2](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.2.md) after 4 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Iconian Dig Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.2.md) (`sth_iconian_crisis.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`sth_iconian_crisis.1`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_iconian_crisis.1`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.1.md) <- **this event**
- depth 1: [Iconian Dig Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.2.md) (`sth_iconian_crisis.2`)
- depth 2: [`sth_iconian_crisis.3`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.3.md)
- depth 3: [Further Iconian Activity](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.4.md) (`sth_iconian_crisis.4`)
- depth 4: [`sth_iconian_crisis.5`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.5.md)
- depth 5: [More Iconian Activity](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.6.md) (`sth_iconian_crisis.6`)

## Flags set by this event

`iconian_crisis_starting_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
