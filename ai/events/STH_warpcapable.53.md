# STH_warpcapable.53

- **Type:** Event
- **ID:** `STH_warpcapable.53`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.53](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_warp_capable_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **33:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"barzan_bid_rival_1"* is set
      - Set country flag *"barzan_winner"*
      - Remember this as target *"barzan_winner"*
  - **33:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"barzan_bid_rival_2"* is set
      - Set country flag *"barzan_winner"*
      - Remember this as target *"barzan_winner"*
  - **33:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"barzan_bid_rival_2"* is set
      - Set country flag *"barzan_winner"*
      - Remember this as target *"barzan_winner"*

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Country flag *"barzan_winner"* is set
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_warpcapable.54](https://www.stnewhorizons.org/ai/events/STH_warpcapable.54.md) after 5 days
    - **50:**
      - Trigger event [STH_warpcapable.56](https://www.stnewhorizons.org/ai/events/STH_warpcapable.56.md) after 5 days

## Triggered By (2)

Events that fire this event:

- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`) - via option 4 "Let us consider this further."
- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.51.md) (`STH_warpcapable.51`) - via option 1 "Bid Low.", option 2 "Bid Medium.", option 3 "Bid High.", option 4 "Abandon the Auction."

## Triggers (2)

Events this event fires:

- [Successfully won the Barzan Bid](https://www.stnewhorizons.org/ai/events/STH_warpcapable.54.md) (`STH_warpcapable.54`) - from the event's own effects (not a specific option)
- [Barzan Wormhole secured](https://www.stnewhorizons.org/ai/events/STH_warpcapable.56.md) (`STH_warpcapable.56`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 12: [`STH_warpcapable.53`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md) <- **this event**

## Flags set by this event

`barzan_winner`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
