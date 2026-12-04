# The Game

- **Type:** Event
- **ID:** `STH_warpcapable.15`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.15](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** The Game (text key `STH_warpcapable.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ktarian_game` ([image](https://www.stnewhorizons.org/pictures/ktarian_game.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

The Ktarian game very quickly became a big hit amongst our people and was played across our cities and military installations, picking the game up was easy, putting it down was more difficult and the addictive nature of the game became apparent when many found they could not put it down. Thankfully a young wizkid was able to devise a cure using an optical burst from a modified palm beacon to counter the effect of the device on their bridge crew, subsequently programming the ship's internal lighting to broadcast the same frequency throughout the ship.

Following this near miss the game has been banned across \[Root.GetName\].

## Options (1)

1. Ban and destroy all copies of the game.

## Option 1 of 1: Ban and destroy all copies of the game.

Button text key: `STH_warpcapable.15.a`

### Effects

- Gain Influence -30, Trained Officers -10
- Remove Relic: An Addictive Ktarian Game

## Triggered By (1)

Events that fire this event:

- [`STH_warpcapable.13`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.13.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_warpcapable.13`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.13.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_warpcapable.13`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.13.md)
- depth 1: [The Game](https://www.stnewhorizons.org/ai/events/STH_warpcapable.14.md) (`STH_warpcapable.14`)
- depth 1: [The Game](https://www.stnewhorizons.org/ai/events/STH_warpcapable.15.md) (`STH_warpcapable.15`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
