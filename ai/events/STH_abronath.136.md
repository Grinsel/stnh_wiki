# The Mysterious Trader

- **Type:** Event
- **ID:** `STH_abronath.136`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.136](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.136)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** The Mysterious Trader (text key `STH_abronath.136.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

An alien who proclaims to be an 'archaeologist', though our records show a large criminal record, has come to us with an offer. For the cost of a portion of our latinum for the next year, they would be willing to give us part of the Abronath. If we refuse this offer, it seems other buyers are already lining up.

## Options (3)

1. Make the sale. We will use it for ourselves.
2. Make the sale. We will keep it safe.
3. No deal.

## Option 1 of 3: Make the sale. We will use it for ourselves.

Button text key: `STH_abronath.136.a`

### Effects

- Add Relic: Middle Abronath Piece
- Apply modifier **"Bought Abronath"** for 360 days

## Option 2 of 3: Make the sale. We will keep it safe.

Button text key: `STH_abronath.136.b`

### Effects

- Add Relic: Middle Abronath Piece
- Apply modifier **"Bought Abronath"** for 360 days

## Option 3 of 3: No deal.

Button text key: `STH_abronath.136.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_abronath.135](https://www.stnewhorizons.org/ai/events/STH_abronath.135.md) after 350 days

### Triggers events

- [Abronath Missing](https://www.stnewhorizons.org/ai/events/STH_abronath.135.md) (`STH_abronath.135`)

## Triggered By (1)

Events that fire this event:

- [Abronath Missing](https://www.stnewhorizons.org/ai/events/STH_abronath.135.md) (`STH_abronath.135`) - via option 1 "Unfortunate."

## Triggers (1)

Events this event fires:

- [Abronath Missing](https://www.stnewhorizons.org/ai/events/STH_abronath.135.md) (`STH_abronath.135`) - from option 3

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Abronath Missing](https://www.stnewhorizons.org/ai/events/STH_abronath.135.md) (`STH_abronath.135`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Abronath Missing](https://www.stnewhorizons.org/ai/events/STH_abronath.135.md) (`STH_abronath.135`)
- depth 1: [The Mysterious Trader](https://www.stnewhorizons.org/ai/events/STH_abronath.136.md) (`STH_abronath.136`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
