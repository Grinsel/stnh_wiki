# STH_federation_council.103

- **Type:** Event
- **ID:** `STH_federation_council.103`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.103](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_council_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"federation_council_formed"*
- Remember this as target *"federationCouncilEstablisher"*
- **Create a new country:**
  - Name: United Federation of Planets Council
  - Type: Agency
  - Authority: Agency
  - Auto Delete: **no**
  - Species: Event Target:FederationCouncilEstablisher
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Federation3.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - blue
      - customcolor579
      - null
      - null
  - Ethos: Event Target:FederationCouncilEstablisher
  - Ignore Initial Colony Error: **yes**
  - **Effect:**
    - Remember this globally as target *"federation_council_country"*
    - Set country flag *"federation_council_country"*
    - **Set Subject Of:**
      - Who: Event Target:FederationCouncilEstablisher
      - Preset: The Federation Council
    - Set country flag *"agency_of:@event_target:federationCouncilEstablisher"*
    - **Create a new leader:**
      - Class: Random Ruler
      - Species: Event Target:FederationCouncilEstablisher
      - Name:
      - +3 Skill
    - Establish Communications No Message: Root
- Trigger event [STH_federation_council.201](https://www.stnewhorizons.org/ai/events/STH_federation_council.201.md) after 3 days
- **Every Agreement:**
  - **Where:**
    - Agreement Preset: The Federation Council
  - **Set Agreement Preset:**
    - Preset: The Federation Council
    - Apply Terms: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_federation_council.201`](https://www.stnewhorizons.org/ai/events/STH_federation_council.201.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_federation_council.103`](https://www.stnewhorizons.org/ai/events/STH_federation_council.103.md) <- **this event**

## Flags set by this event

`agency_of:@event_target:federationCouncilEstablisher`, `federation_council_country`, `federation_council_formed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
