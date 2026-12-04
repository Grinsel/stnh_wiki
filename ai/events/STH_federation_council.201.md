# STH_federation_council.201

- **Type:** Event
- **ID:** `STH_federation_council.201`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.201](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_council_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Neptune
  - Remember this as target *"sol_neptune_sb1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"federation_council_country"* is set
  - Remember this globally as target *"federation_council_country"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"federation_council_formed"* is set
  - **If the following is true:**
    - Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets_tng"* is set
  - **Then do:**
    - **Create a new fleet:**
      - Name: Starbase One
      - **Settings:**
        - Spawn Debris: **no**
      - **Effect:**
        - Transfer ownership to: Target "federation council country"
        - **Create a new ship:**
          - Name: Starbase One
          - Design: Starbase 1
        - **Set Location:**
          - **Target:** event_target:sol_neptune_sb1
          - +20 Distance
          - Angle:
        - Remember this as target *"federation_starbase_one"*
        - Set fleet flag *"federation_starbase_one"*
        - **Target "federation council country":**
          - Set Custom Capital Location: Event Target:Federation Starbase One
    - **Otherwise:**
      - **Create a new fleet:**
        - Name: Starbase One
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "federation council country"
          - **Create a new ship:**
            - Name: Starbase One
            - Design: Starbase 1
          - **Set Location:**
            - **Target:** root.capital_scope
            - +20 Distance
            - Angle:
          - Remember this as target *"federation_starbase_one"*
          - Set fleet flag *"federation_starbase_one"*
          - **Target "federation council country":**
            - Set Custom Capital Location: Event Target:Federation Starbase One

## Triggered By (1)

Events that fire this event:

- [`STH_federation_council.103`](https://www.stnewhorizons.org/ai/events/STH_federation_council.103.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_federation_council.103`](https://www.stnewhorizons.org/ai/events/STH_federation_council.103.md)
- depth 5: [`STH_federation_council.201`](https://www.stnewhorizons.org/ai/events/STH_federation_council.201.md) <- **this event**

## Flags set by this event

`federation_starbase_one`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
