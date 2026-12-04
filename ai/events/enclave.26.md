# Mercenary Enclave Destroyed

- **Type:** Event
- **ID:** `enclave.26`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.26](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** Mercenary Enclave Destroyed (text key `enclave.25`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:merc_system`
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

Word has reached us that a Mercenary Enclave has been destroyed by the \[mercenary_destroyer.GetName\] in \[merc_system.GetName\]. The aggressors proved too strong for the \[FROM.GetName\] to face on their own, and the station housing the Board, barracks, and their shipyards was destroyed. The mercenary fleet disbanded shortly after, as every captain was left to fend for themselves, but some representatives have stated that they will honor the company's contracts in logistics and starbase garrisoning as best they can despite the dissolution of the Company.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Enclaves Created"** for multiplier: value:created_merc_number

## Options (2)

1. Unfortunate.
2. They will pay for this.

## Option 1 of 2: Unfortunate.

Button text key: `UNFORTUNATE`

### Shows if

The option is only shown if:

- **None of the following:**
  - Country flag *"merc_enclave_founder"* is set
  - *@root = true*

## Option 2 of 2: They will pay for this.

Button text key: `enclave.26.a`

### Shows if

The option is only shown if:

- Country flag *"merc_enclave_founder"* is set
- *@root = true*

## Triggered By (1)

Events that fire this event:

- [`enclave.23`](https://www.stnewhorizons.org/ai/events/enclave.23.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`enclave.23`](https://www.stnewhorizons.org/ai/events/enclave.23.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`enclave.23`](https://www.stnewhorizons.org/ai/events/enclave.23.md)
- depth 1: [`enclave.24`](https://www.stnewhorizons.org/ai/events/enclave.24.md)
- depth 1: [Mercenary Enclave Destroyed](https://www.stnewhorizons.org/ai/events/enclave.25.md) (`enclave.25`)
- depth 1: [Mercenary Enclave Destroyed](https://www.stnewhorizons.org/ai/events/enclave.26.md) (`enclave.26`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
