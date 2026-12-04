# enclave.304

- **Type:** Event
- **ID:** `enclave.304`
- **Listed in:** [Events > enclave](groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.304](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.304)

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

- **If the following is true:**
  - **The source:**
    - **Not:** Country flag *"salvager_enclave_country"* is set
- **Then do:**
  - **The source:**
    - Trigger event [enclave.305](enclave.305.md)
- **Otherwise:**
  - **The source's source:**
    - Trigger event [enclave.305](enclave.305.md)

## Triggers (1)

Events this event fires:

- [\[salvager_enclave_country.GetName\]](enclave.305.md) (`enclave.305`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](enclave.300.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](enclave.305.md) (`enclave.305`)
- depth 2: [`enclave.304`](enclave.304.md) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
