# STH_relic_hunters.605

- **Type:** Event
- **ID:** `STH_relic_hunters.605`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.605](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.605)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Country flag *"bajoran_republic"* is set OR Species class is **Humanoid**
  - Remember this as target *"STH_relic_hunters_cultural_owner_country"*
- **If the following is true:**
  - Target "STH relic hunters cultural owner country" exists
  - **Target "STH relic hunters cultural owner country":**
    - **Not:** Is the same empire as Target "STH relic hunters selling country"
    - Has communications with Target "STH relic hunters selling country"
    - **Resource Stockpile Compare:**
      - Resource: Latinum
      - Value: more than 500
- **Then do:**
  - **Target "STH relic hunters cultural owner country":**
    - Remember this as target *"STH_relic_hunters_winning_bidder_country_cultural_owner"*
  - Trigger event [STH_relic_hunters.606](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.606.md)
- **Otherwise, if:**
  - **Not:** Target "STH relic hunters broker country" exists
  - **For any country where:**
    - Country type is **Fail text** OR Is Medium Country: OR Is Minor Country:
    - **Not:** Is the same empire as Target "STH relic hunters selling country"
    - Has communications with Target "STH relic hunters selling country"
    - Has communications with Target "STH relic hunters selling country"
    - **Resource Stockpile Compare:**
      - Resource: Latinum
      - Value: more than 500
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country type is **Fail text** OR Is Medium Country: OR Is Minor Country:
      - **Not:** Is the same empire as Target "STH relic hunters selling country"
      - Has communications with Target "STH relic hunters selling country"
      - **Resource Stockpile Compare:**
        - Resource: Latinum
        - Value: more than 500
    - Remember this as target *"STH_relic_hunters_winning_bidder_country"*
  - Trigger event [STH_relic_hunters.606](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.606.md)
- **Otherwise, if:**
  - Target "STH relic hunters broker country" exists
  - **For any country where:**
    - Country type is **Fail text** OR Is Medium Country: OR Is Minor Country:
    - **Not:** Is the same empire as Target "STH relic hunters selling country"
    - Has communications with Target "STH relic hunters selling country"
    - **Not:** Is the same empire as Target "STH relic hunters broker country"
    - Has communications with Target "STH relic hunters broker country"
    - **Resource Stockpile Compare:**
      - Resource: Latinum
      - Value: more than 500
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country type is **Fail text** OR Is Medium Country: OR Is Minor Country:
      - **Not:** Is the same empire as Target "STH relic hunters selling country"
      - Has communications with Target "STH relic hunters selling country"
      - **Not:** Is the same empire as Target "STH relic hunters broker country"
      - Has communications with Target "STH relic hunters broker country"
      - **Resource Stockpile Compare:**
        - Resource: Latinum
        - Value: more than 500
    - Remember this as target *"STH_relic_hunters_winning_bidder_country"*
  - Trigger event [STH_relic_hunters.606](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.606.md)
- **Otherwise:**
  - Trigger event [STH_relic_hunters.6000](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.6000.md)

## Triggered By (1)

Events that fire this event:

- [Auctioning A Relic](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.600.md) (`STH_relic_hunters.600`) - via option 3 "Orb Of Memory - Min Bid:"

## Triggers (2)

Events this event fires:

- [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.606.md) (`STH_relic_hunters.606`) - from the event's own effects (not a specific option)
- [Auction Failed!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.6000.md) (`STH_relic_hunters.6000`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 54 events linked by triggering. Chain start: [Auctioning A Relic](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.600.md) (`STH_relic_hunters.600`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Auctioning A Relic](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.600.md) (`STH_relic_hunters.600`)
- depth 1: [`STH_relic_hunters.605`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.605.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
