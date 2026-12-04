# STH_klingon_mechanics.1502

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1502`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1502](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1502)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Is independent
- **None of these:**
  - Country flag *"federation_integration_kdf_great_houses_integrate"* is set
  - Country flag *"federation_integration_kdf_great_houses_pirate"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Subject:**
  - **Where:**
    - Target "klingon house mrek" exists
    - **None of the following:**
      - **The owner:**
        - Has Megastructure: The Great Houses of the Klingon Empire
  - Trigger event [STH_klingon_houses.1](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.1.md)
- **Every Subject:**
  - **Where:**
    - Target "klingon house mogh" exists
    - **None of the following:**
      - **The owner:**
        - Has Megastructure: The Great Houses of the Klingon Empire
  - Trigger event [STH_klingon_houses.2](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.2.md)
- **Every Subject:**
  - **Where:**
    - Target "sth klingon ho duras" exists
    - **None of the following:**
      - **The owner:**
        - Has Megastructure: The Great Houses of the Klingon Empire
  - Trigger event [STH_klingon_houses.3](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3.md)
- **Every Subject:**
  - **Where:**
    - Target "klingon house martok" exists
    - **None of the following:**
      - **The owner:**
        - Has Megastructure: The Great Houses of the Klingon Empire
  - Trigger event [STH_klingon_houses.4](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.4.md)
- **Every Subject:**
  - **Where:**
    - Target "klingon house antaak" exists
    - **None of the following:**
      - **The owner:**
        - Has Megastructure: The Great Houses of the Klingon Empire
  - Trigger event [STH_klingon_houses.5](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.5.md)
- **Every Subject:**
  - **Where:**
    - Target "klingon house kor" exists
    - **None of the following:**
      - **The owner:**
        - Has Megastructure: The Great Houses of the Klingon Empire
  - Trigger event [STH_klingon_houses.6](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.6.md)
- **Every Subject:**
  - **Where:**
    - Target "klingon house konjah" exists
    - **None of the following:**
      - **The owner:**
        - Has Megastructure: The Great Houses of the Klingon Empire
  - Trigger event [STH_klingon_houses.7](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.7.md)
- **Every Subject:**
  - **Where:**
    - Target "sth klingon ho mokai" exists
    - **None of the following:**
      - **The owner:**
        - Has Megastructure: The Great Houses of the Klingon Empire
  - Trigger event [STH_klingon_houses.8](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.8.md)
- **Every Subject:**
  - **Where:**
    - Target "sth klingon ho gowron" exists
    - **None of the following:**
      - **The owner:**
        - Has Megastructure: The Great Houses of the Klingon Empire
  - Trigger event [STH_klingon_houses.9](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.9.md)
- **Every Subject:**
  - **Where:**
    - Target "klingon house kang" exists
    - **None of the following:**
      - **The owner:**
        - Has Megastructure: The Great Houses of the Klingon Empire
  - Trigger event [STH_klingon_houses.10](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.10.md)
- **Every Subject:**
  - **Where:**
    - Target "klingon house koloth" exists
    - **None of the following:**
      - **The owner:**
        - Has Megastructure: The Great Houses of the Klingon Empire
  - Trigger event [STH_klingon_houses.11](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.11.md)

## Triggers (11)

Events this event fires:

- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.1.md) (`STH_klingon_houses.1`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.2.md) (`STH_klingon_houses.2`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3.md) (`STH_klingon_houses.3`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.4.md) (`STH_klingon_houses.4`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.5.md) (`STH_klingon_houses.5`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.6.md) (`STH_klingon_houses.6`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.7.md) (`STH_klingon_houses.7`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.8.md) (`STH_klingon_houses.8`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.9.md) (`STH_klingon_houses.9`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.10.md) (`STH_klingon_houses.10`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.11.md) (`STH_klingon_houses.11`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [`STH_klingon_mechanics.1502`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1502.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics.1502`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1502.md) <- **this event**
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.1.md) (`STH_klingon_houses.1`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.10.md) (`STH_klingon_houses.10`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.11.md) (`STH_klingon_houses.11`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.2.md) (`STH_klingon_houses.2`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3.md) (`STH_klingon_houses.3`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.4.md) (`STH_klingon_houses.4`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.5.md) (`STH_klingon_houses.5`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.6.md) (`STH_klingon_houses.6`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.7.md) (`STH_klingon_houses.7`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.8.md) (`STH_klingon_houses.8`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.9.md) (`STH_klingon_houses.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
