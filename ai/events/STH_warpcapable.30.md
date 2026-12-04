# Second Contact Mission

- **Type:** Event
- **ID:** `STH_warpcapable.30`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.30](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Second Contact Mission (text key `STH_militaryship.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_second_contact` ([image](https://www.stnewhorizons.org/pictures/second_contact.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

The term second contact is used to describe the subsequent official encounter between representatives of two species or governments following first contact and can be critical to building a new relationship, however it is not the most glamorous assignment and is often left to the support vessels whilst the heroes take on more exciting missions.

Second contact was seen as important as it allowed the facilitation of continued communication and to ensure that all administrative documentation were complete and correct.

When it comes to selecting an Admiral for this mission sometimes it pays to be on the lower decks.

## Trigger Conditions

The event can only fire if:

- **For any country where:**
  - Country flag *"second_contact_country"* is set
  - **The capital planet:**
    - **The star system:**
      - Has Access Fleet: ROOT

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"second_contact_cooldown"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"second_contact_country"* is set
  - Remember this as target *"second_contact_country"*

## Options (3)

1. Begin Second Contact.
2. Cancel Mission.
3. No need for a second contact mission.

## Option 1 of 3: Begin Second Contact.

Button text key: `STH_militaryship.201.a`

### Shows if

The option is only shown if:

- **The source:**
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic

### Effects

- **The source:**
  - Set country flag *"second_contact_country"*
  - **Set Closed Borders:**
    - Who: ROOT
    - Status: **no**
    - +360 Forced
- **Enable special project:**
  - Name: Second Contact Mission
  - Location: From.Capital Scope

### Flags set

`second_contact_country`

## Option 2 of 3: Cancel Mission.

Button text key: `STH_militaryship.201.b`

### Shows if

The option is only shown if:

- **The source's source:**
  - Has **Xenophobe** ethic
  - Has **Fanatic Xenophobe** ethic

### Effects

- **The source:**
  - Set country flag *"second_contact_country"* (360 days)
- **Enable special project:**
  - Name: Second Contact Mission
  - Location: From.Capital Scope

### Flags set

`second_contact_country`

## Option 3 of 3: No need for a second contact mission.

Button text key: `STH_militaryship.201.c`

## Triggered By (1)

Events that fire this event:

- [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`) - via option 11 "Arrange Second Contact."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)
- depth 11: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`)
- depth 12: [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`)
- depth 13: [Second Contact Mission](https://www.stnewhorizons.org/ai/events/STH_warpcapable.30.md) (`STH_warpcapable.30`) <- **this event**

## Flags set by this event

`second_contact_cooldown`, `second_contact_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
