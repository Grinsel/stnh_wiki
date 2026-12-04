# sth_start.9

- **Type:** Event
- **ID:** `sth_start.9`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.9](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.9)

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

- Is Undine Empire: **no**
- Is not an Assimilator

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.9 - Add starting buildings"*
- **For every owned planet:**
  - **Where:**
    - **The owner:**
      - Is not an Assimilator
      - Is not a Machine Empire
      - Is Undine Empire: **no**
      - Is Habitat Empire: **no**
    - Is the capital world
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Capital Starting Buildings Added
      - **The planet:**
        - Has Carrier Flag: Founders Planet
      - **The planet:**
        - Has Carrier Flag: Xindus Azati
      - **The planet:**
        - Has Carrier Flag: Planet Cravica
      - **The planet:**
        - Has Carrier Flag: Planet Pralora
      - **The planet:**
        - Has Carrier Flag: Voth Great Journey Start Anchor
  - **If the following is true:**
    - **Not:** Planet class is **Arkship**
  - **Then do:**
    - Generate Start Districts: **yes**
    - **The planet:**
      - Set Carrier Flag: Capital Starting Districts Added
  - **The planet:**
    - Set Carrier Flag: Capital Starting Districts Added
  - **If the following is true:**
    - **Not:** Planet class is **Arkship**
  - **Then do:**
    - Generate Start Buildings: **yes**
  - Add Extra Start Buildings: **yes**
  - *Log: "sth_start.9 - Adding starting buildings & districts to \[THIS.GetName\]"*
  - **The planet:**
    - Set Carrier Flag: Capital Starting Buildings Added
- **For every owned planet:**
  - **Where:**
    - **The owner:**
      - Is not an Assimilator
      - Is not a Machine Empire
      - Is Undine Empire: **no**
      - Is Habitat Empire: **no**
    - Is not the capital
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Non Capital Starting Buildings Added
      - **The planet:**
        - Has Carrier Flag: Founders Planet
      - **The planet:**
        - Has Carrier Flag: Xindus Azati
      - **The planet:**
        - Has Carrier Flag: Elauria
      - **The planet:**
        - Has Carrier Flag: Pjem Planet
      - **The planet:**
        - Has Carrier Flag: Boreth Planet
      - **The planet:**
        - Has Carrier Flag: Rura Penthe
      - **The planet:**
        - Has Carrier Flag: Voth Great Journey Start Anchor
      - **The planet:**
        - Has Carrier Flag: Sol Mars
      - **The planet:**
        - Has Carrier Flag: Sol Earth Luna
  - Generate Non Capital Start Buildings: **yes**
  - Add Extra Start Buildings: **yes**
  - *Log: "sth_start.9 - Adding starting buildings & districts to \[THIS.GetName\]"*
  - **The planet:**
    - Set Carrier Flag: Non Capital Starting Buildings Added
- **For every owned planet:**
  - **Where:**
    - **Any one of:**
      - **The planet:**
        - Has Carrier Flag: Sol Mars
      - **The planet:**
        - Has Carrier Flag: Sol Earth Luna
  - **If the following is true:**
    - **Not:** Planet class is **Arkship**
  - **Then do:**
    - Generate Start Districts: **yes**
    - **The planet:**
      - Set Carrier Flag: Capital Starting Districts Added
  - **The planet:**
    - Set Carrier Flag: Capital Starting Districts Added
  - **If the following is true:**
    - **Not:** Planet class is **Arkship**
  - **Then do:**
    - Generate Start Buildings: **yes**
  - Add Extra Start Buildings: **yes**
  - *Log: "sth_start.9 - Adding starting buildings & districts to \[THIS.GetName\]"*
  - **The planet:**
    - Set Carrier Flag: Starting Buildings Added
- **For every owned planet:**
  - **Where:**
    - **The owner:**
      - Country flag *"is_stnh_fallen_empire"* is set
      - Is not an Assimilator
      - Is Undine Empire: **no**
      - **Not:** Country flag *"voth_theocracy"* is set
  - Generate Fallen Empire Start Buildings: **yes**
  - *Log: "sth_start.9 - Adding extra buildings to \[THIS.GetName\]"*
  - **The planet:**
    - Set Carrier Flag: Starting Extra Buildings Added
- **For every owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Founders Planet
    - **The owner:**
      - Is not an Assimilator
  - Generate Founders Planet Start: **yes**
  - *Log: "sth_start.9 - Adding starting buildings to \[THIS.GetName\]"*
  - **The planet:**
    - Set Carrier Flag: Starting Buildings Added
- **For every owned planet:**
  - **Where:**
    - **The owner:**
      - Country type is **Primitive**
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Starting Primitive Buildings Added
  - Generate Sth Basic Districts: **yes**
  - **If the following is true:**
    - **Not:** Has building **Regional Capitals**
  - **Then do:**
    - Build: **Regional Capitals**
  - *Log: "sth_start.9 - Adding primitive buildings to \[THIS.GetName\]"*
  - **The planet:**
    - Set Carrier Flag: Starting Primitive Buildings Added
- **If the following is true:**
  - Is a Machine Empire
  - Is Undine Empire: **no**
  - Is Habitat Empire: **no**
- **Then do:**
  - **For every owned planet:**
    - **Where:**
      - Is the capital world
    - Generate Machine Start: **yes**
    - *Log: "sth_start.9 - Adding starting buildings to \[THIS.GetName\]"*
    - **The planet:**
      - Set Carrier Flag: Machine Capital Starting Buildings Added
- **If the following is true:**
  - Is Habitat Empire: **yes**
- **Then do:**
  - **For every owned planet:**
    - **Where:**
      - Is the capital world
    - Generate Habitat Planet Start: **yes**
    - Add Extra Start Buildings: **yes**
    - *Log: "sth_start.9 - Adding starting buildings to \[THIS.GetName\]"*
    - **The planet:**
      - Set Carrier Flag: Habitat Starting Buildings Added
  - **For every owned planet:**
    - **Where:**
      - Is not the capital
    - Generate Habitat Planet Start: **yes**
    - Add Extra Start Buildings: **yes**
    - *Log: "sth_start.9 - Adding starting buildings to \[THIS.GetName\]"*
    - **The planet:**
      - Set Carrier Flag: Non Capital Hab Starting Buildings Added
- **If the following is true:**
  - Is a Vulcan story empire
- **Then do:**
  - **For every owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Pjem Planet
    - Generate Pjem Start Buildings: **yes**
    - *Log: "sth_start.9 - Adding starting buildings to \[THIS.GetName\]"*
    - **The planet:**
      - Set Carrier Flag: Starting Buildings Added

## Triggered By (6)

Events that fire this event:

- [`STH_MirrorUniverse_event.999`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md) - via its own effects (not a specific option)
- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - via option 12 "Continue without adding Empires."
- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`) - via option 1 "Create all major countries.", option 2 "Create all major countries.", option 3 "Create all major countries.", option 4 "Create all major countries.", option 5 "Add the Alpha Quadrant Powers.", option 6 "Add the Beta Quadrant Powers.", option 7 "Add the Gamma Quadrant Powers.", option 8 "Add the Delta Quadrant Powers.", option 11 "Randomise Empires."
- [Multiplayer Naval Cap Setup](https://www.stnewhorizons.org/ai/events/sth_start.10015.md) (`sth_start.10015`) - via option 1 "Enable Naval Cap Penalty (Host Decision).", option 2 "Keep Naval Cap Penalty ON (Host Decision).", option 3 "Disable Naval Cap Penalty (Host Decision).", option 4 "Keep Naval Cap Penalty OFF (Host Decision)."
- [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md) - via its own effects (not a specific option)
- [`STH_tng_mu.12`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.12.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
