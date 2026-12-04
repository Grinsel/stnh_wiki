# enclave.23

- **Type:** Event
- **ID:** `enclave.23`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.23](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.23)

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

- **The owner:**
  - Is Mercenary: **yes**
  - **FROMFROM:**
    - Ship size is **Mercenary Starbase**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - **The star system:**
    - Remember this as target *"merc_system"*
- **FROM:**
  - Trigger event [enclave.25](https://www.stnewhorizons.org/ai/events/enclave.25.md)
  - Remember this as target *"mercenary_destroyer"*
- **For every country:**
  - **Where:**
    - Has communications with ROOT
    - **Not:** Is Country: Event Target:Mercenary Destroyer
    - Country type is **Fail text**
  - Trigger event [enclave.26](https://www.stnewhorizons.org/ai/events/enclave.26.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy country: yes
- **For every country:**
  - **Where:**
    - Has active modifier **Enclaves Created**
  - Trigger event [enclave.24](https://www.stnewhorizons.org/ai/events/enclave.24.md) after 2 days

## Triggers (3)

Events this event fires:

- [`enclave.24`](https://www.stnewhorizons.org/ai/events/enclave.24.md) - from the event's own effects (not a specific option)
- [Mercenary Enclave Destroyed](https://www.stnewhorizons.org/ai/events/enclave.25.md) (`enclave.25`) - from the event's own effects (not a specific option)
- [Mercenary Enclave Destroyed](https://www.stnewhorizons.org/ai/events/enclave.26.md) (`enclave.26`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`enclave.23`](https://www.stnewhorizons.org/ai/events/enclave.23.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`enclave.23`](https://www.stnewhorizons.org/ai/events/enclave.23.md) <- **this event**
- depth 1: [`enclave.24`](https://www.stnewhorizons.org/ai/events/enclave.24.md)
- depth 1: [Mercenary Enclave Destroyed](https://www.stnewhorizons.org/ai/events/enclave.25.md) (`enclave.25`)
- depth 1: [Mercenary Enclave Destroyed](https://www.stnewhorizons.org/ai/events/enclave.26.md) (`enclave.26`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
