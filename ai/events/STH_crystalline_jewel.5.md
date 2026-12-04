# The item doesn't seem to interest many buyers.

- **Type:** Event
- **ID:** `STH_crystalline_jewel.5`
- **Listed in:** [Events > STH_crystalline_jewel](https://www.stnewhorizons.org/ai/events/groups/sth-crystalline-jewel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_crystalline_jewel&selectedEvent=STH_crystalline_jewel.5](https://www.stnewhorizons.org/events.html?namespace=STH_crystalline_jewel&selectedEvent=STH_crystalline_jewel.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_crystalline_jewel` (faction: generic, category: anomaly, 5 events)
- **Title:** The item doesn't seem to interest many buyers. (text key `STH_crystalline_jewel.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_the_auction` ([image](https://www.stnewhorizons.org/pictures/the_auction.webp))
- **Source file:** `STH_anomaly_crystalline_jevel.txt`

## Description

After the auction starts it comes apparent that there is very limited interest in the item on sale. The auctioneer's seeming lack of knowledge on how to properly highlight the uniqueness of the item and its features does not help matters either. After a long session of trying to get any sort of decent price for jewel the auctioneer finally has to settle for a disappointingly low bid.

## Options (1)

1. What a disaster!

## Option 1 of 1: What a disaster!

Button text key: `STH_crystalline_jewel.5.a`

### Effects

- **The owner:**
  - Small Plus Fixed Latinum Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Relic auction](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.2.md) (`STH_crystalline_jewel.2`) - via option 1 "Lets start the auction."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [A Crystalline jewel is found](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.1.md) (`STH_crystalline_jewel.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A Crystalline jewel is found](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.1.md) (`STH_crystalline_jewel.1`)
- depth 1: [Relic auction](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.2.md) (`STH_crystalline_jewel.2`)
- depth 2: [The item draws significant interest](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.3.md) (`STH_crystalline_jewel.3`)
- depth 2: [There is some interest for the item](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.4.md) (`STH_crystalline_jewel.4`)
- depth 2: [The item doesn't seem to interest many buyers.](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.5.md) (`STH_crystalline_jewel.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
