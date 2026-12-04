# Termination Notice

- **Type:** Event
- **ID:** `enclave.296`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.296](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.296)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** Termination Notice (text key `enclave.294.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_mercenary_fleet` ([image](https://www.stnewhorizons.org/pictures/mercenary_fleet.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

Dearest client,

As provisioned by clause 285b.15 of our contract, we must regrettably bring our arrangement to an early close and recall the Mercenary Fleet that you rented from us. As per contract stipulations: this notice serves as your 3-month warning before the fleet must leave your service. We enclose the generous compensation to which you are entitled.

We apologize for the inconvenience, and wish you the best of luck in your future endeavors.

## Options (2)

1. Unfortunate.
2. We needed those ships!

## Option 1 of 2: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- Colossal Fixed Energy Reward: **yes**

## Option 2 of 2: We needed those ships!

Button text key: `enclave.294.b`

### Effects

- Colossal Fixed Energy Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.285.md) (`enclave.285`) - via option 3 "It's a deal!"

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.285.md) (`enclave.285`)
- depth 5: [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.296.md) (`enclave.296`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
