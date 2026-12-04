# Truce broken!

- **Type:** Event
- **ID:** `STH_dominion_story.223`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.223](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.223)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Truce broken! (text key `STH_dominion_story.223.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominion_ship` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Mighty Founder, it is with great regret that we must inform the Great Link that the truce arranged with the Solids from the Alpha Quadrant has been broken, one of their ships has travelled through the wormhole into space bordering the Dominion territory. Our trust in the \[dominionTarget.owner.GetName\] has been broken and they have made a foolish mistake in believing they can challenge the might of the Dominion and the wisdom of the Founders.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - **Add Trust:**
    - `amount = -250`
    - Who: Event Target:DominionTarget
  - **Add Casus Belli:**
    - Type: Cb Demilitarisation
    - Who: Event Target:DominionTarget
    - `days = 360`
- **Pick a random country:**
  - **Where:**
    - Country flag *"dominionTarget"* is set
  - **Add Trust:**
    - `amount = -250`
    - Who: Event Target:The Dominion
  - **Add Casus Belli:**
    - Type: Cb Demilitarisation
    - Who: Event Target:The Dominion
    - `days = 360`

## Options (1)

1. This will not be tolerated.

## Option 1 of 1: This will not be tolerated.

Button text key: `STH_dominion_story.223.a`

## Triggered By (2)

Events that fire this event:

- [`STH_dominion_story.220`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.220.md) - via its own effects (not a specific option)
- [`STH_dominion_story.221`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.221.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_dominion_story.220`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.220.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_story.220`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.220.md)
- depth 1: [Truce broken!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.223.md) (`STH_dominion_story.223`) <- **this event**
- depth 2: [`STH_dominion_story.221`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.221.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
