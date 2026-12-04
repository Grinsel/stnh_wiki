# \[From.GetName\] - \[FromFrom.GetName\] Mediation

- **Type:** Event
- **ID:** `theFederation.126`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.126](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.126)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[From.GetName\] - \[FromFrom.GetName\] Mediation (text key `theFederation.126.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

Both the \[From.GetName\] and the \[FromFrom.GetName\] have accepted our offer to mediate their dispute.

A conference will be scheduled on one of the two parties' homeworlds to begin the process.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this globally as target *"fedCouncilMediateA"*
- **The source's source:**
  - Remember this globally as target *"fedCouncilMediateB"*
- **Randomly choose one of:**
  - **10:**
    - **Enable special project:**
      - Name: Facilitate \[fedCouncilMediateA.GetName\] - \[fedCouncilMediateB.GetName\] Talks
      - Owner: ROOT
      - Location: From.Capital Scope
  - **10:**
    - **Modifier:**
      - `factor = 0`
      - **The source's source:**
        - Has Closed Borders: Root
    - **Enable special project:**
      - Name: Facilitate \[fedCouncilMediateA.GetName\] - \[fedCouncilMediateB.GetName\] Talks
      - Owner: ROOT
      - Location: Fromfrom.Capital Scope

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `theFederation.126.a`

## Triggered By (1)

Events that fire this event:

- [\[From.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.124.md) (`theFederation.124`) - via option 1 "Accept mediation."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.120.md) (`theFederation.120`)
- depth 12: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.121.md) (`theFederation.121`)
- depth 13: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.122.md) (`theFederation.122`)
- depth 14: [\[From.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.123.md) (`theFederation.123`)
- depth 15: [\[From.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.124.md) (`theFederation.124`)
- depth 16: [\[From.GetName\] - \[FromFrom.GetName\] Mediation](https://www.stnewhorizons.org/ai/events/theFederation.126.md) (`theFederation.126`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
