# sth_start.11

- **Type:** Event
- **ID:** `sth_start.11`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.11](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- Sth Random Maps: OR Sth Mirror Maps:
- **None of these:**
  - Country flag *"voth_theocracy"* is set
  - Country flag *"vau_nakat_order"* is set
- Is Borg Empire: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.11 - Add starting buildings"*
- **For every owned planet:**
  - **Where:**
    - Is the capital world
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Starting Buildings Added
  - **If the following is true:**
    - **Not:** Planet class is **Arkship**
  - **Then do:**
    - Generate Start Buildings: **yes**
  - Add Extra Start Buildings: **yes**
  - *Log: "sth_start.11 - Adding starting buildings to \[THIS.GetName\]"*
  - **The planet:**
    - Set Carrier Flag: Starting Buildings Added
- **For every owned planet:**
  - **Where:**
    - Is not the capital
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Starting Buildings Added
  - Add Extra Start Buildings: **yes**
  - *Log: "sth_start.11 - Adding starting buildings to \[THIS.GetName\]"*
  - **The planet:**
    - Set Carrier Flag: Starting Buildings Added

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Triggered By (1)

Events that fire this event:

- [`sth_start.10002`](https://www.stnewhorizons.org/ai/events/sth_start.10002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [What's new in ST Horizons](https://www.stnewhorizons.org/ai/events/sth_start.999.md) (`sth_start.999`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [What's new in ST Horizons](https://www.stnewhorizons.org/ai/events/sth_start.999.md) (`sth_start.999`)
- depth 1: [`sth_start.10002`](https://www.stnewhorizons.org/ai/events/sth_start.10002.md)
- depth 2: [`STH_fix.139`](https://www.stnewhorizons.org/ai/events/STH_fix.139.md)
- depth 2: [`sth_start.11`](https://www.stnewhorizons.org/ai/events/sth_start.11.md) <- **this event**
- depth 2: [`sth_start.19`](https://www.stnewhorizons.org/ai/events/sth_start.19.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
