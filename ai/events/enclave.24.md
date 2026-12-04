# enclave.24

- **Type:** Event
- **ID:** `enclave.24`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.24](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `overlord_enclaves_events.txt`

## After Effects

Executed after the player has picked an option (whichever it is):

- Apply modifier **"Enclaves Created"** for multiplier: value:created_merc_number

## Triggered By (1)

Events that fire this event:

- [`enclave.23`](https://www.stnewhorizons.org/ai/events/enclave.23.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`enclave.23`](https://www.stnewhorizons.org/ai/events/enclave.23.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`enclave.23`](https://www.stnewhorizons.org/ai/events/enclave.23.md)
- depth 1: [`enclave.24`](https://www.stnewhorizons.org/ai/events/enclave.24.md) <- **this event**
- depth 1: [Mercenary Enclave Destroyed](https://www.stnewhorizons.org/ai/events/enclave.25.md) (`enclave.25`)
- depth 1: [Mercenary Enclave Destroyed](https://www.stnewhorizons.org/ai/events/enclave.26.md) (`enclave.26`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
