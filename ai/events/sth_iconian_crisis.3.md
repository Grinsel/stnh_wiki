# sth_iconian_crisis.3

- **Type:** Event
- **ID:** `sth_iconian_crisis.3`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.3](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_iconian_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Galaxy Planet:**
  - **Where:**
    - The owner exists
    - **None of these:**
      - Is owned by The root scope
      - Has Carrier Flag: Sth Iconian Planet Selected
      - **The owner:**
        - Is Undine Empire: **yes**
      - **The owner:**
        - Country type is **Ufp Member World**
      - **All of:**
        - **The owner:**
          - **Not:** Country flag *"united_federation_of_planets"* is set
        - **The star system:**
          - starbase exists
          - **Starbase:**
            - **The owner:**
              - Country flag *"united_federation_of_planets"* is set
    - Has Carrier Flag: Sth Iconian Invasion 1 OR Has deposit **Iconia Ruins** OR Has deposit **Iconian Gateway** OR Has deposit **Iconian Ruins**
  - **Randomly choose one of:**
    - **20:**
      - Create Archaeological Site: Mysterious signal from Iconian Ruins
      - **The planet:**
        - Set Carrier Flag: Sth Iconian Planet Selected
    - **20:**
      - Create Archaeological Site: Seismic Activity Detected
      - Set Carrier Flag: Sth Iconian Planet Selected
    - **20:**
      - Create Archaeological Site: Potential Iconian Site Found
      - Set Carrier Flag: Sth Iconian Planet Selected
    - **20:**
      - Create Archaeological Site: Ancient Ruins Found
      - Set Carrier Flag: Sth Iconian Planet Selected
    - **20:**
  - **If the following is true:**
    - The owner exists
  - **Then do:**
    - **The owner:**
      - Trigger event [sth_iconian_crisis.4](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.4.md) after 4 days

## Triggered By (1)

Events that fire this event:

- [Iconian Dig Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.2.md) (`sth_iconian_crisis.2`) - via option 1 "Fascinating."

## Triggers (1)

Events this event fires:

- [Further Iconian Activity](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.4.md) (`sth_iconian_crisis.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`sth_iconian_crisis.1`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_iconian_crisis.1`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.1.md)
- depth 1: [Iconian Dig Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.2.md) (`sth_iconian_crisis.2`)
- depth 2: [`sth_iconian_crisis.3`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.3.md) <- **this event**
- depth 3: [Further Iconian Activity](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.4.md) (`sth_iconian_crisis.4`)
- depth 4: [`sth_iconian_crisis.5`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.5.md)
- depth 5: [More Iconian Activity](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.6.md) (`sth_iconian_crisis.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
