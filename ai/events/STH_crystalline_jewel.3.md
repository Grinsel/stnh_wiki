# The item draws significant interest

- **Type:** Event
- **ID:** `STH_crystalline_jewel.3`
- **Listed in:** [Events > STH_crystalline_jewel](https://www.stnewhorizons.org/ai/events/groups/sth-crystalline-jewel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_crystalline_jewel&selectedEvent=STH_crystalline_jewel.3](https://www.stnewhorizons.org/events.html?namespace=STH_crystalline_jewel&selectedEvent=STH_crystalline_jewel.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_crystalline_jewel` (faction: generic, category: anomaly, 5 events)
- **Title:** The item draws significant interest (text key `STH_crystalline_jewel.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_the_auction` ([image](https://www.stnewhorizons.org/pictures/the_auction.webp))
- **Source file:** `STH_anomaly_crystalline_jevel.txt`

## Description

After the auction has started it comes apparent that there is significant interest for the unique item with multiple potential buyers fiercely competing against each other to get it. As a result the price keeps rising several times securing us a very handsome sum.

## Options (1)

1. Excellent news.

## Option 1 of 1: Excellent news.

Button text key: `STH_crystalline_jewel.3.a`

### Effects

- **The owner:**
  - Massive Fixed Latinum Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Relic auction](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.2.md) (`STH_crystalline_jewel.2`) - via option 1 "Lets start the auction."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [A Crystalline jewel is found](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.1.md) (`STH_crystalline_jewel.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A Crystalline jewel is found](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.1.md) (`STH_crystalline_jewel.1`)
- depth 1: [Relic auction](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.2.md) (`STH_crystalline_jewel.2`)
- depth 2: [The item draws significant interest](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.3.md) (`STH_crystalline_jewel.3`) <- **this event**
- depth 2: [There is some interest for the item](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.4.md) (`STH_crystalline_jewel.4`)
- depth 2: [The item doesn't seem to interest many buyers.](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.5.md) (`STH_crystalline_jewel.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
