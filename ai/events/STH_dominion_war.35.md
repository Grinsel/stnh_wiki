# A Necessary Lie

- **Type:** Event
- **ID:** `STH_dominion_war.35`
- **Listed in:** [Events > STH_dominion_war](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.35](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.35)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_war` (faction: dominion, category: war, 16 events)
- **Title:** A Necessary Lie (text key `STH_dominion_war.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_dominion_war_expansion_events.txt`

## Description

The operation succeeded, though traces of our involvement remain. The Romulans have entered the war; the moral and political cost will be ours to bear.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Gain Influence -100, Unity -500
- **If the following is true:**
  - Target "romulan star empire" exists
  - **Target "romulan star empire":**
    - Is independent
    - **Not:** Is at war with Target "the dominion"
- **Then do:**
  - **Target "romulan star empire":**
    - Join War: Event Target:Quadrant Invasion Target
- Remove country flag *"sth_pale_moonlight_active"*

## Options (1)

1. I can live with it.

## Option 1 of 1: I can live with it.

Button text key: `STH_dominion_war.35.a`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_war.33`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.33.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_dominion_war.33`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.33.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_war.33`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.33.md)
- depth 1: [The Romulans Enter the War](https://www.stnewhorizons.org/ai/events/STH_dominion_war.34.md) (`STH_dominion_war.34`)
- depth 1: [A Necessary Lie](https://www.stnewhorizons.org/ai/events/STH_dominion_war.35.md) (`STH_dominion_war.35`) <- **this event**
- depth 1: [The Deception Exposed](https://www.stnewhorizons.org/ai/events/STH_dominion_war.36.md) (`STH_dominion_war.36`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
