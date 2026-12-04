# enclave.200

- **Type:** Event
- **ID:** `enclave.200`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.200](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.200)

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
  - Is Mercenary: **yes**
  - Country flag *"mercenary_enclave_country"* is set
- **None of these:**
  - Country flag *"enclave_mercenary_cooldown"* is set
  - Is not an Assimilator
  - Is Undine Empire: **no**
  - Is Ufp Member World: **no**
  - Has policy: *"mercenary_use_yes"* OR Country flag *"inherited_merc_group"* is set
- **None of the following:**
  - **Has Active Event:**
    - enclave.205
    - enclave.210
    - enclave.211
    - enclave.215
    - enclave.220
    - enclave.235
    - enclave.240
    - enclave.245
    - enclave.250
    - enclave.255
    - enclave.260
    - enclave.270
    - enclave.275
    - enclave.280
    - enclave.285

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ai Trade Facility:**
  - Offer Hire Mercenary Fleet: **yes**
  - Offer Prolong Fleet Contract: **yes**
  - **The source:**
    - Remember this as target *"mercenary_enclave_country"*
    - Remove Loaning Fleet Flag: **yes**
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)
  - *Log: "\[THIS.GetName\]:talking to enclave"*
  - *Log: "\[FROM.GetName\]:being spoken to"*
- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - Set country flag *"enclave_mercenary_cooldown"* (60 days)
- *Log: "\[THIS.GetName\]:talking to enclave \[FROM.GetName\]"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

## Triggers (1)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [`enclave.200`](https://www.stnewhorizons.org/ai/events/enclave.200.md) <- **this event**

## Flags set by this event

`enclave_mercenary_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
