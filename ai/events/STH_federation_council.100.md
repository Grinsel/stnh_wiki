# Federation Council Formed

- **Type:** Event
- **ID:** `STH_federation_council.100`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.100](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation Council Formed (text key `STH_federation_council.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root.capital_scope`
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

With the formation of the United Federation of Planets, the founding members establish the Federation Council, a democratic voice with a seat for all members of the Federation. The council can be called for an extraordinary session to enact matters of importance to the Federation and Starfleet.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"federation_council_formed"*
- Remember this as target *"federationCouncilEstablisher"*

## Options (4)

1. What is the role of the council.
2. How does it work?
3. How often can the council be called.
4. Form the Council.

## Option 1 of 4: What is the role of the council.

Button text key: `STH_federation_council.100.a`

### Effects

- **Response text:** The coucil helps facilitate and implement a number of important decisions for the UFP.
- *Dialog only - no gameplay effects*

## Option 2 of 4: How does it work?

Button text key: `STH_federation_council.100.b`

### Effects

- **Response text:** The Federation Council appears as a contact in the Contact List and can be accessed from this screen whenever needed.
- *Dialog only - no gameplay effects*

## Option 3 of 4: How often can the council be called.

Button text key: `STH_federation_council.100.c`

### Effects

- **Response text:** Certain decisions require the full assembly of the council, which means major decisions can only be made every 60 days.
- *Dialog only - no gameplay effects*

## Option 4 of 4: Form the Council.

Button text key: `STH_federation_council.100.d`

### Effects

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
- Trigger event [STH_federation_council.200](https://www.stnewhorizons.org/ai/events/STH_federation_council.200.md) after 3 days
- **Every Agreement:**
  - **Where:**
    - Agreement Preset: The Federation Council
  - **Set Agreement Preset:**
    - Preset: The Federation Council
    - Apply Terms: **yes**

### Triggers events

- [The First Federation Starbase](https://www.stnewhorizons.org/ai/events/STH_federation_council.200.md) (`STH_federation_council.200`)

### Flags set

`agency_of:@event_target:federationCouncilEstablisher`, `federation_council_country`

## Triggered By (1)

Events that fire this event:

- [Starfleet Command](https://www.stnewhorizons.org/ai/events/theFederation.16.md) (`theFederation.16`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [The First Federation Starbase](https://www.stnewhorizons.org/ai/events/STH_federation_council.200.md) (`STH_federation_council.200`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 20.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)
- depth 16: [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.10.md) (`theFederation.10`)
- depth 18: [`theFederation.14`](https://www.stnewhorizons.org/ai/events/theFederation.14.md)
- depth 19: [Starfleet Command](https://www.stnewhorizons.org/ai/events/theFederation.16.md) (`theFederation.16`)
- depth 20: [Federation Council Formed](https://www.stnewhorizons.org/ai/events/STH_federation_council.100.md) (`STH_federation_council.100`) <- **this event**

## Flags set by this event

`agency_of:@event_target:federationCouncilEstablisher`, `federation_council_country`, `federation_council_formed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
