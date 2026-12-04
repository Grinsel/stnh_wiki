# enclave.2059

- **Type:** Event
- **ID:** `enclave.2059`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2059](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2059)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `overlord_enclaves_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"mercenary_enclave_country"*
  - Remove Loaning Fleet Flag: **yes**
- **The source:**
  - Trigger event [enclave.2060](https://www.stnewhorizons.org/ai/events/enclave.2060.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_contract_expired`

## Triggers (1)

Events this event fires:

- [Fleet Contract Ended](https://www.stnewhorizons.org/ai/events/enclave.2060.md) (`enclave.2060`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [Fleet Contract Ended](https://www.stnewhorizons.org/ai/events/enclave.2060.md) (`enclave.2060`)
- depth 5: [`enclave.2059`](https://www.stnewhorizons.org/ai/events/enclave.2059.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
