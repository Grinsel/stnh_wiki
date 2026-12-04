# sth_iconian_crisis.30

- **Type:** Event
- **ID:** `sth_iconian_crisis.30`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.30](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_iconian_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"iconian_investigation_next_stage"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "iconian empire" exists
- **Then do:**
  - *Log: "Iconians Exist"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"iconian_crisis_starting_country"* is set
    - Trigger event [sth_iconian_crisis.32](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.32.md) after 35 days (random delay up to 3 days)
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Iconian Gateway Planet
    - **The star system:**
      - **Spawn Megastructure:**
        - Name: Iconian Empire
        - Type: Iconian Orbital Gateway
        - +25 Orbit Distance
        - Owner: Event Target:Iconian Empire
        - Graphical Culture: Iconian 01
        - Random Pos: **yes**
        - +360 Orbit Angle
        - **Init Effect:**
          - Set Megastructure Flag: Iconian Gateway Mega
  - **Pick a random country:**
    - **Where:**
      - Country flag *"iconian_empire"* is set
    - Stnh Make Awakened Giant: **yes**
    - Stnh Spawn Iconian Crisis Task Forces: **yes**
    - **Set Faction Hostility:**
      - Become hostile towards yes
    - Add Seen Bypass Type: Iconian Gateway
- **Otherwise:**
  - Create Iconian Empire: **yes**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Iconian Gateway Planet
    - **Carrier Event:**
      - Id: Sth Iconian Crisis.31
      - `days = 5`

## Triggered By (5)

Events that fire this event:

- [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.14.md) (`sth_iconian_crisis.14`) - via option 1 "Investigate this structure."
- [Signal vanishes without a trace](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.18.md) (`sth_iconian_crisis.18`) - via option 1 "Complete the dig."
- [An Iconian Site!](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.21.md) (`sth_iconian_crisis.21`) - via option 1 "Begin work."
- [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.26.md) (`sth_iconian_crisis.26`) - via option 1 "Begin work."
- [`sth_iconian_crisis.27`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.27.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Concerning Activity at Iconian Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.32.md) (`sth_iconian_crisis.32`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.14.md) (`sth_iconian_crisis.14`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.14.md) (`sth_iconian_crisis.14`)
- depth 1: [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md) <- **this event**
- depth 2: [Concerning Activity at Iconian Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.32.md) (`sth_iconian_crisis.32`)
- depth 2: [Signal vanishes without a trace](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.18.md) (`sth_iconian_crisis.18`)
- depth 2: [An Iconian Site!](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.21.md) (`sth_iconian_crisis.21`)
- depth 2: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.26.md) (`sth_iconian_crisis.26`)
- depth 2: [`sth_iconian_crisis.27`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.27.md)

## Flags set by this event

`iconian_gateway_mega`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
