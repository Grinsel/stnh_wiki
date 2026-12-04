# Share Technology

- **Type:** Event
- **ID:** `theFederation.1208`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1208](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1208)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Share Technology (text key `theFederation.1208.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_mechanics.txt`

## Description

The Federation was formed on the principles of sharing technology and we would embrace this act of support, which will allow us to build the resources of our world and make the Federation stronger as a result.

## Options (2)

1. We shall share our latest tech.
2. Back.

## Option 1 of 2: We shall share our latest tech.

Button text key: `theFederation.1208.a`

**Tooltip:** *Opinion: +15* (key `opinion15`)

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 499
- Has Unity: Amount: more than 2499

### Effects

- Gain Influence -500, Unity -2500
- **Response text:** We are grateful for this boost to our technology, the Federation is truly a generous state.
- ***Behind the scenes:***
  - **Target "selected member world":**
    - **Add Trust:**
      - Who: Root
      - `amount = 15`
    - Set country flag *"updating_databanks"* (3600 days)
    - **Copy Techs From:**
      - **Target:** root

### Flags set

`updating_databanks`

## Option 2 of 2: Back.

Button text key: `theFederation.170.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)
- **For every country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remove country flag *"selected_member_world"*

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)

## Triggered By (1)

Events that fire this event:

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - via option 7 "Share Technology."

## Triggers (1)

Events this event fires:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 10: [Share Technology](https://www.stnewhorizons.org/ai/events/theFederation.1208.md) (`theFederation.1208`) <- **this event**

## Flags set by this event

`updating_databanks`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
