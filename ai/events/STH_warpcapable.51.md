# The Barzan Wormhole

- **Type:** Event
- **ID:** `STH_warpcapable.51`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.51](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** The Barzan Wormhole (text key `STH_warpcapable.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_barzan_wormhole` ([image](https://www.stnewhorizons.org/pictures/barzan_wormhole.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

Bidding for the Wormhole is about to begin, \[Root.GetName\] has been joined by \[barzan_bid_rival_1.GetName\], \[barzan_bid_rival_2.GetName\], \[barzan_bid_rival_3.GetName\] all bidding for the prize. Our financial advisers have suggested that we could make one of three bids.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"barzan_wormhole_bid_yes"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"barzan_planetary_republic"* is set
  - Remember this as target *"barzans"*
  - **Random Neighbor Country:**
    - **Where:**
      - Is a normal country
      - Is AI-controlled
    - Set country flag *"barzan_bid_rival_1"* (360 days)
    - Remember this as target *"barzan_bid_rival_1"*
  - **Random Neighbor Country:**
    - **Where:**
      - Is a normal country
      - Is AI-controlled
      - **Not:** Country flag *"barzan_bid_rival_1"* is set
    - Set country flag *"barzan_bid_rival_2"* (360 days)
    - Remember this as target *"barzan_bid_rival_2"*
  - **Random Neighbor Country:**
    - **Where:**
      - Is a normal country
      - Is AI-controlled
      - **None of these:**
        - Country flag *"barzan_bid_rival_1"* is set
        - Country flag *"barzan_bid_rival_2"* is set
    - Set country flag *"barzan_bid_rival_3"* (360 days)
    - Remember this as target *"barzan_bid_rival_3"*

## Options (4)

1. Bid Low.
2. Bid Medium.
3. Bid High.
4. Abandon the Auction.

## Option 1 of 4: Bid Low.

Button text key: `STH_warpcapable.51.a`

### Shows if

The option is only shown if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: at least 150

### Effects

- Gain Latinum -150
- Set country flag *"barzan_bid_low"* (30 days)
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_warpcapable.53](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md) after 5 days
    - **20:**
      - Trigger event [STH_warpcapable.52](https://www.stnewhorizons.org/ai/events/STH_warpcapable.52.md) after 5 days

### Triggers events

- [The winning bid!](https://www.stnewhorizons.org/ai/events/STH_warpcapable.52.md) (`STH_warpcapable.52`)
- [`STH_warpcapable.53`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md)

### Flags set

`barzan_bid_low`

## Option 2 of 4: Bid Medium.

Button text key: `STH_warpcapable.51.b`

### Shows if

The option is only shown if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: at least 250

### Effects

- Set country flag *"barzan_bid_medium"* (30 days)
- Gain Latinum -250
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_warpcapable.53](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md) after 5 days
    - **50:**
      - Trigger event [STH_warpcapable.52](https://www.stnewhorizons.org/ai/events/STH_warpcapable.52.md) after 5 days

### Triggers events

- [The winning bid!](https://www.stnewhorizons.org/ai/events/STH_warpcapable.52.md) (`STH_warpcapable.52`)
- [`STH_warpcapable.53`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md)

### Flags set

`barzan_bid_medium`

## Option 3 of 4: Bid High.

Button text key: `STH_warpcapable.51.c`

### Shows if

The option is only shown if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: at least 500

### Effects

- Large Fixed Latinum Cost: **yes**
- Set country flag *"barzan_bid_high"* (30 days)
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **15:**
      - Trigger event [STH_warpcapable.53](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md) after 5 days
    - **85:**
      - Trigger event [STH_warpcapable.52](https://www.stnewhorizons.org/ai/events/STH_warpcapable.52.md) after 5 days

### Triggers events

- [The winning bid!](https://www.stnewhorizons.org/ai/events/STH_warpcapable.52.md) (`STH_warpcapable.52`)
- [`STH_warpcapable.53`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md)

### Flags set

`barzan_bid_high`

## Option 4 of 4: Abandon the Auction.

Button text key: `STH_warpcapable.51.d`

### Effects

- Trigger event [STH_warpcapable.53](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md) after 5 days

### Triggers events

- [`STH_warpcapable.53`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md)

## Triggered By (1)

Events that fire this event:

- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`) - via option 3 "We shall bid!"

## Triggers (2)

Events this event fires:

- [The winning bid!](https://www.stnewhorizons.org/ai/events/STH_warpcapable.52.md) (`STH_warpcapable.52`) - from option 1, option 2, option 3
- [`STH_warpcapable.53`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md) - from option 1, option 2, option 3, option 4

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
- depth 12: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.51.md) (`STH_warpcapable.51`) <- **this event**

## Flags set by this event

`barzan_bid_high`, `barzan_bid_low`, `barzan_bid_medium`, `barzan_bid_rival_1`, `barzan_bid_rival_2`, `barzan_bid_rival_3`, `barzan_wormhole_bid_yes`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
