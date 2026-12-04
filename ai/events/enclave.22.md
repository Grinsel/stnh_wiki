# enclave.22

- **Type:** Event
- **ID:** `enclave.22`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.22](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `overlord_enclaves_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "mercenary enclave creator":**
  - Set country flag *"merc_enclave_founder"*
  - *@root = true*
  - Set country flag *"founded_a_merc_group"*

## Triggered By (1)

Events that fire this event:

- [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [`enclave.22`](https://www.stnewhorizons.org/ai/events/enclave.22.md) <- **this event**

## Flags set by this event

`founded_a_merc_group`, `merc_enclave_founder`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
