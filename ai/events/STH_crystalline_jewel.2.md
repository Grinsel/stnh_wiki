# Relic auction

- **Type:** Event
- **ID:** `STH_crystalline_jewel.2`
- **Listed in:** [Events > STH_crystalline_jewel](https://www.stnewhorizons.org/ai/events/groups/sth-crystalline-jewel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_crystalline_jewel&selectedEvent=STH_crystalline_jewel.2](https://www.stnewhorizons.org/events.html?namespace=STH_crystalline_jewel&selectedEvent=STH_crystalline_jewel.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_crystalline_jewel` (faction: generic, category: anomaly, 5 events)
- **Title:** Relic auction (text key `STH_crystalline_jewel.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_auction_prep` ([image](https://www.stnewhorizons.org/pictures/auction_prep.webp))
- **Source file:** `STH_anomaly_crystalline_jevel.txt`

## Description

After advertising the upcoming big auction for sometime buyers from all around the quadrant have gathered in anticipation of the event.

## Options (1)

1. Lets start the auction.

## Option 1 of 1: Lets start the auction.

Button text key: `STH_crystalline_jewel.2.a`

### Effects

- **Randomly choose one of:**
  - **30:**
    - Trigger event [STH_crystalline_jewel.3](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.3.md) after 5 days
  - **50:**
    - Trigger event [STH_crystalline_jewel.4](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.4.md) after 5 days
  - **20:**
    - Trigger event [STH_crystalline_jewel.5](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.5.md) after 5 days

### Triggers events

- [The item draws significant interest](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.3.md) (`STH_crystalline_jewel.3`)
- [There is some interest for the item](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.4.md) (`STH_crystalline_jewel.4`)
- [The item doesn't seem to interest many buyers.](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.5.md) (`STH_crystalline_jewel.5`)

## Triggered By (1)

Events that fire this event:

- [A Crystalline jewel is found](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.1.md) (`STH_crystalline_jewel.1`) - via option 2 "Sell it."

## Triggers (3)

Events this event fires:

- [The item draws significant interest](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.3.md) (`STH_crystalline_jewel.3`) - from option 1
- [There is some interest for the item](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.4.md) (`STH_crystalline_jewel.4`) - from option 1
- [The item doesn't seem to interest many buyers.](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.5.md) (`STH_crystalline_jewel.5`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [A Crystalline jewel is found](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.1.md) (`STH_crystalline_jewel.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A Crystalline jewel is found](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.1.md) (`STH_crystalline_jewel.1`)
- depth 1: [Relic auction](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.2.md) (`STH_crystalline_jewel.2`) <- **this event**
- depth 2: [The item draws significant interest](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.3.md) (`STH_crystalline_jewel.3`)
- depth 2: [There is some interest for the item](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.4.md) (`STH_crystalline_jewel.4`)
- depth 2: [The item doesn't seem to interest many buyers.](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.5.md) (`STH_crystalline_jewel.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
