# enclave.300

- **Type:** Event
- **ID:** `enclave.300`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.300](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `overlord_enclaves_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Country type is **Enclave**
  - Country flag *"salvager_enclave_country"* is set
- **None of the following:**
  - **Has Active Event:**
    - enclave.305
    - enclave.310
    - enclave.315
    - enclave.320
    - enclave.325
    - enclave.330
    - enclave.335
    - enclave.340
    - enclave.341
    - enclave.342
    - enclave.345

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "salvager enclave country" exists
- **Then do:**
  - **The source:**
    - Remember this globally as target *"salvager_enclave_country"*
- Trigger event [enclave.305](https://www.stnewhorizons.org/ai/events/enclave.305.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

## Triggers (1)

Events this event fires:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md) <- **this event**
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.330.md) (`enclave.330`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.340.md) (`enclave.340`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.345.md) (`enclave.345`)
- depth 3: [`enclave.311`](https://www.stnewhorizons.org/ai/events/enclave.311.md)
- depth 3: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`)
- depth 3: [`enclave.321`](https://www.stnewhorizons.org/ai/events/enclave.321.md)
- depth 3: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`)
- depth 3: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.341.md) (`enclave.341`)
- depth 3: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.342.md) (`enclave.342`)
- depth 3: [Commissioned Salvage](https://www.stnewhorizons.org/ai/events/enclave.365.md) (`enclave.365`)
- depth 4: [`enclave.312`](https://www.stnewhorizons.org/ai/events/enclave.312.md)
- depth 4: [Reclaimed Bounty](https://www.stnewhorizons.org/ai/events/enclave.360.md) (`enclave.360`)
- depth 2: [`enclave.304`](https://www.stnewhorizons.org/ai/events/enclave.304.md)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.335.md) (`enclave.335`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
