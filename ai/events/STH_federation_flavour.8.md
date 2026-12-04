# Message from the Nagus

- **Type:** Event
- **ID:** `STH_federation_flavour.8`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.8](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Message from the Nagus (text key `STH_federation_flavour.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Greetings, greetings! I am Grand Nagus \[ferengiLeader.GetName\] as excited as the citizens of \[ferengi_alliance.capital_scope.GetName\] are to join the mighty \[Root.GetName\], we do have some minor ... contractual concerns to discuss.

The appropriation of wealth and profit is essential to every warm-bodied Ferengi and we would be looking for some form of concession to our culture, perhaps limited to our headskirts?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengi_alliance"* is set
  - Remember this as target *"ferengi_alliance"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengi_alliance"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"ferengiLeader"*

## Options (3)

1. This is acceptable.
2. Our deal is final Ferengi.
3. The dress code is non-negotiable.

## Option 1 of 3: This is acceptable.

Button text key: `STH_federation_flavour.8.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 20

### Effects

- **Response text:** We thank you and look forward to our long and profitable future together.
- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - +150 Add Situation Progress
- Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - Trigger event [STH_federation_flavour.9](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.9.md) after 4 days

### Triggers events

- [Urgent Message from \[objecting_country.GetName\] Ambassador](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.9.md) (`STH_federation_flavour.9`)

## Option 2 of 3: Our deal is final Ferengi.

Button text key: `STH_federation_flavour.8.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 10

### Effects

- **Response text:** You drive a hard bargain, we accept.
- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - +200 Add Situation Progress
- Gain Influence -10
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
    - **20:**
      - Trigger event [STH_federation_flavour.9](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.9.md) after 4 days

### Triggers events

- [Urgent Message from \[objecting_country.GetName\] Ambassador](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.9.md) (`STH_federation_flavour.9`)

## Option 3 of 3: The dress code is non-negotiable.

Button text key: `STH_federation_flavour.5.c`

### Effects

- **Response text:** This stance will not be well received by our proud warriors!
- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - -100 Add Situation Progress
- Tiny Fixed Unity Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.7.md) (`STH_federation_flavour.7`) - via option 1 "Agree to meet with the Nagus."

## Triggers (1)

Events this event fires:

- [Urgent Message from \[objecting_country.GetName\] Ambassador](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.9.md) (`STH_federation_flavour.9`) - from option 1, option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.7.md) (`STH_federation_flavour.7`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.7.md) (`STH_federation_flavour.7`)
- depth 1: [Message from the Nagus](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.8.md) (`STH_federation_flavour.8`) <- **this event**
- depth 2: [Urgent Message from \[objecting_country.GetName\] Ambassador](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.9.md) (`STH_federation_flavour.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
