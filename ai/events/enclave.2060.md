# Fleet Contract Ended

- **Type:** Event
- **ID:** `enclave.2060`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2060](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2060)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** Fleet Contract Ended (text key `enclave.2060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_mercenary_fleet` ([image](https://www.stnewhorizons.org/pictures/mercenary_fleet.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

Our contract with the \[event_target:mercenary_enclave_country.GetName\] has ended and their fleet is about to depart. Should we contact them to renew the contract?

## Options (2)

1. Not at this time.
2. Yes, open communications.

## Option 1 of 2: Not at this time.

Button text key: `enclave.2060.a`

## Option 2 of 2: Yes, open communications.

Button text key: `enclave.2060.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

## Triggered By (1)

Events that fire this event:

- [`enclave.2059`](https://www.stnewhorizons.org/ai/events/enclave.2059.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from option 2

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [Fleet Contract Ended](https://www.stnewhorizons.org/ai/events/enclave.2060.md) (`enclave.2060`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
