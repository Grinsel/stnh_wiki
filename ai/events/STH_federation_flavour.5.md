# Meeting with the Chancellor

- **Type:** Event
- **ID:** `STH_federation_flavour.5`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.5](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Meeting with the Chancellor (text key `STH_federation_flavour.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

It is an honour to meet you \[Root.GetRulerTitle\] \[Root.GetRulerName\], I am \[klingonLeader.GetName\]. I can see that you are a notable warrior willing to discuss this topic with me, many would not... Our warriors are wary of giving up the Klingon way of life and submitting to the Federation, and whilst we can see the benefits of a stronger future together, I need something to take back to the uncertain elements within the Empire who fear the loss of our culture.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Remember this as target *"klingon_empire"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"klingonLeader"*

## Options (3)

1. Amend the dress code.
2. Please provide more details.
3. The dress code is non-negotiable.

## Option 1 of 3: Amend the dress code.

Button text key: `STH_federation_flavour.5.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 25

### Effects

- **Response text:** You are an honourable leader.
- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - +150 Add Situation Progress
- Tiny Fixed Influence Cost: **yes**

## Option 2 of 3: Please provide more details.

Button text key: `STH_federation_flavour.5.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We ask that you allow our warriors to wear a simple baldric displaying their house crest as a mark of respect.

## Option 3 of 3: The dress code is non-negotiable.

Button text key: `STH_federation_flavour.5.c`

### Effects

- **Response text:** This stance will not be well received by our proud warriors!
- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - -100 Add Situation Progress
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
    - **40:**
      - Trigger event [STH_federation_flavour.6](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.6.md) after 4 days
- Tiny Fixed Unity Reward: **yes**

### Triggers events

- [The Klingons back out of Federation Membership](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.6.md) (`STH_federation_flavour.6`)

## Triggered By (1)

Events that fire this event:

- [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.4.md) (`STH_federation_flavour.4`) - via option 1 "Agree to discuss with the Chancellor."

## Triggers (1)

Events this event fires:

- [The Klingons back out of Federation Membership](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.6.md) (`STH_federation_flavour.6`) - from option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.4.md) (`STH_federation_flavour.4`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.4.md) (`STH_federation_flavour.4`)
- depth 1: [Meeting with the Chancellor](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.5.md) (`STH_federation_flavour.5`) <- **this event**
- depth 2: [The Klingons back out of Federation Membership](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.6.md) (`STH_federation_flavour.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
