# Abronath Missing

- **Type:** Event
- **ID:** `STH_abronath.132`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.132](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.132)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** Abronath Missing (text key `STH_abronath.132.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_resource_cache` ([image](https://www.stnewhorizons.org/pictures/resource_cache.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

Archaeologists have fled from the \[Root.GetName\] due to the recent political upheaval, and have taken a piece of the Abronath in their flight. Recovery of the artifact is not likely.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_abronath.132.a`

### Effects

- Remove Relic: Inner Abronath Piece
- Apply modifier **"Lost Abronath"** for 360 days
- ***Behind the scenes:***
  - **Random Playable Country:**
    - **Where:**
      - Country type is **Fail text**
      - Is independent
    - Trigger event [STH_abronath.133](https://www.stnewhorizons.org/ai/events/STH_abronath.133.md)

### Triggers events

- [The Mysterious Trader](https://www.stnewhorizons.org/ai/events/STH_abronath.133.md) (`STH_abronath.133`)

## Triggered By (1)

Events that fire this event:

- [The Mysterious Trader](https://www.stnewhorizons.org/ai/events/STH_abronath.133.md) (`STH_abronath.133`) - via option 3 "No deal."

## Triggers (1)

Events this event fires:

- [The Mysterious Trader](https://www.stnewhorizons.org/ai/events/STH_abronath.133.md) (`STH_abronath.133`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Abronath Missing](https://www.stnewhorizons.org/ai/events/STH_abronath.132.md) (`STH_abronath.132`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Abronath Missing](https://www.stnewhorizons.org/ai/events/STH_abronath.132.md) (`STH_abronath.132`) <- **this event**
- depth 1: [The Mysterious Trader](https://www.stnewhorizons.org/ai/events/STH_abronath.133.md) (`STH_abronath.133`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
