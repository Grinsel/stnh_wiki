# A mysterious game

- **Type:** Event
- **ID:** `STH_warpcapable.12`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.12](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** A mysterious game (text key `STH_warpcapable.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ktarian_game` ([image](https://www.stnewhorizons.org/pictures/ktarian_game.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

On returning from the visit to Ktaria our away teams noticed that many Ktarians were using a strange single-player headset device worn over the ears and using a visual interface. On questioning the locals it turns out it is a new game sweeping the planet, the game displayed a grid pattern on which the player had to direct hovering disks into cone shaped objects over the course of multiple levels. The ever friendly Ktarians offer us the game to take away.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ktarian_coalition"* is set
  - Remember this as target *"ktarian_coalition_game"*

## Options (2)

1. Accept the game from the Ktarians.
2. We have no time to play such games.

## Option 1 of 2: Accept the game from the Ktarians.

Button text key: `STH_warpcapable.12.a`

### Effects

- Set country flag *"warpcapable_ktarian_start"*
- Add Relic: An Addictive Ktarian Game

### Flags set

`warpcapable_ktarian_start`

## Option 2 of 2: We have no time to play such games.

Button text key: `STH_warpcapable.12.b`

### Effects

- Set country flag *"warpcapable_ktarian_start"*

### Flags set

`warpcapable_ktarian_start`

## Triggered By (1)

Events that fire this event:

- [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`) - via option 18 "May we try this famous Ktarian game we have heard so much about?"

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
- depth 13: [A mysterious game](https://www.stnewhorizons.org/ai/events/STH_warpcapable.12.md) (`STH_warpcapable.12`) <- **this event**

## Flags set by this event

`warpcapable_ktarian_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
