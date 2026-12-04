# The Barzan Wormhole

- **Type:** Event
- **ID:** `STH_warpcapable.50`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.50](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** The Barzan Wormhole (text key `STH_warpcapable.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:barzans.capital_scope`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

Greetings \[Root.GetRulerName\], I am \[barzans_leader.GetTitle\] \[barzans_leader.GetName\] leader of the Barzan Planetary Republic. We understand you would like to join the bidding for unique Wormhole. We have no interest in such things, but the Latinum from the sale would work wonders for our small world.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"barzan_wormhole_bidding"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"barzan_planetary_republic"* is set
  - Remember this as target *"barzans"*
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"barzans_leader"*

## Options (4)

1. What are you looking to sell?
2. How can we purchase this?
3. We shall bid!
4. Let us consider this further.

## Option 1 of 4: What are you looking to sell?

Button text key: `STH_warpcapable.50.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We are offering the location and access to attempt to traverse a one of a kind tunnel through space.

## Option 2 of 4: How can we purchase this?

Button text key: `STH_warpcapable.50.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Agree to join the bidding process for a chance to win.

## Option 3 of 4: We shall bid!

Button text key: `STH_warpcapable.50.c`

### Effects

- **Response text:** We welcome you to the process.
- Trigger event [STH_warpcapable.51](https://www.stnewhorizons.org/ai/events/STH_warpcapable.51.md) after 3 days

### Triggers events

- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.51.md) (`STH_warpcapable.51`)

## Option 4 of 4: Let us consider this further.

Button text key: `STH_warpcapable.50.d`

### Effects

- **Response text:** We hope you will reconsider and return later.
- Trigger event [STH_warpcapable.53](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md) after 3 days

### Triggers events

- [`STH_warpcapable.53`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md)

## Triggered By (2)

Events that fire this event:

- [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`) - via option 19 "The Barzan Wormhole."
- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - via option 11 "The Barzan Wormhole."

## Triggers (2)

Events this event fires:

- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.51.md) (`STH_warpcapable.51`) - from option 3
- [`STH_warpcapable.53`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.53.md) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 11: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`) <- **this event**

## Flags set by this event

`barzan_wormhole_bidding`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
