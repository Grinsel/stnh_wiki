# The Game

- **Type:** Event
- **ID:** `STH_warpcapable.14`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.14](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** The Game (text key `STH_warpcapable.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ktarian_game` ([image](https://www.stnewhorizons.org/pictures/ktarian_game.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

The Ktarian game was an instant success and played across our planets and even during downtime on our military ships, and it has had a fantastic effect on our people and military greatly improving the moral of everyone who played the game. However with all crazes they come and go and now the next big thing has come along and taken the spotlight.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ktarian_coalition"* is set
  - Remember this as target *"ktarian_coalition_game"*

## Options (1)

1. Can't wait to play it again.

## Option 1 of 1: Can't wait to play it again.

Button text key: `STH_warpcapable.14.a`

### Effects

- Set country flag *"warpcapable_ktarian_start"*

### Flags set

`warpcapable_ktarian_start`

## Triggered By (1)

Events that fire this event:

- [`STH_warpcapable.13`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.13.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_warpcapable.13`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.13.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_warpcapable.13`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.13.md)
- depth 1: [The Game](https://www.stnewhorizons.org/ai/events/STH_warpcapable.14.md) (`STH_warpcapable.14`) <- **this event**
- depth 1: [The Game](https://www.stnewhorizons.org/ai/events/STH_warpcapable.15.md) (`STH_warpcapable.15`)

## Flags set by this event

`warpcapable_ktarian_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
