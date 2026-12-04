# Evidence against Duras

- **Type:** Event
- **ID:** `STH_redemption.28`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.28](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Evidence against Duras (text key `STH_redemption.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

I have spoken with Worf, son of Mogh, a ...close associate of mine, his family was killed at Khitomer, and Mogh his father has long taken the blame for the failings the Empire suffered on that fateful day.

This new evidence not only links Duras to those events but strongly suggests that his bid for leadership of the Empire is backed by the Romulans. This could prove a great threat to the Federation, as no doubt the Romulans would have more plans that are not in the best interests of the UFP.

Worf and I must work together to present this evidence, Worf can confront Duras whilst I gather the evidence and bring it to the Council and Starfleet.

**Condition** (this text is used if):

- **For any owned leader where:**
  - Leader flag *"worfLeader"* is set

## Description variant 2 of 2

This new evidence not only links Duras to the events at Khitomer but strongly suggests that his bid for leadership of the Empire is backed by the Romulans. This could prove a great threat to the Federation, as no doubt the Romulans would have more plans that are not in the best interests of the UFP.

This evidence could completely derail Duras' bid to take over the leadership of the Empire as no self-respecting warrior would stand alongside this traitor.

**Condition** (this text is used if):

- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"worfLeader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"kehleyr"* is set
  - Remember this as target *"kehleyr"*

## Options (5)

1. What does this mean for Duras?
2. The Council must see this evidence!
3. Send Worf to confront Duras.
4. Send K'Ehleyr to confront Duras.
5. Send K'Ehleyr alone.

## Option 1 of 5: What does this mean for Duras?

Button text key: `STH_redemption.28.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** This evidence could turn the average Klingon against Duras and reveal him as the traitor to the Empire that he is!

## Option 2 of 5: The Council must see this evidence!

Button text key: `STH_redemption.28.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** This could turn the tide and end the threat from House Duras, as well as remove the wrongful suspicions that have plagued the House of Mogh for years.

## Option 3 of 5: Send Worf to confront Duras.

Button text key: `STH_redemption.28.c`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"worfLeader"* is set

### Effects

- Set country flag *"redemption_worf_confronts"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Set country flag *"redemption_kehleyr_dies"*
    - **40:**
      - Set country flag *"redemption_kehleyr_wounded"*
    - **10:**
      - Set country flag *"redemption_kehleyr_ok"*
- Trigger event [STH_redemption.29](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) after 2 days

### Triggers events

- [Duras finds K'Ehleyr alone](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) (`STH_redemption.29`)

### Flags set

`redemption_kehleyr_dies`, `redemption_kehleyr_ok`, `redemption_kehleyr_wounded`, `redemption_worf_confronts`

## Option 4 of 5: Send K'Ehleyr to confront Duras.

Button text key: `STH_redemption.28.d`

### Shows if

The option is only shown if:

- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"worfLeader"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Set country flag *"redemption_kehleyr_dies"*
    - **15:**
      - Set country flag *"redemption_kehleyr_wounded"*
    - **5:**
      - Set country flag *"redemption_kehleyr_ok"*
- Trigger event [STH_redemption.29](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) after 2 days

### Triggers events

- [Duras finds K'Ehleyr alone](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) (`STH_redemption.29`)

### Flags set

`redemption_kehleyr_dies`, `redemption_kehleyr_ok`, `redemption_kehleyr_wounded`

## Option 5 of 5: Send K'Ehleyr alone.

Button text key: `STH_redemption.28.e`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **95:**
      - Set country flag *"redemption_kehleyr_dies"*
    - **5:**
      - Set country flag *"redemption_kehleyr_wounded"*
- Trigger event [STH_redemption.29](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) after 2 days

### Triggers events

- [Duras finds K'Ehleyr alone](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) (`STH_redemption.29`)

### Flags set

`redemption_kehleyr_dies`, `redemption_kehleyr_wounded`

## Triggered By (1)

Events that fire this event:

- [Evidence Found](https://www.stnewhorizons.org/ai/events/STH_redemption.27.md) (`STH_redemption.27`) - via option 2 "Present the evidence."

## Triggers (1)

Events this event fires:

- [Duras finds K'Ehleyr alone](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) (`STH_redemption.29`) - from option 3, option 4, option 5

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [Duras finds K'Ehleyr alone](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) (`STH_redemption.29`)
- depth 3: [Evidence against Duras](https://www.stnewhorizons.org/ai/events/STH_redemption.28.md) (`STH_redemption.28`) <- **this event**

## Flags set by this event

`redemption_kehleyr_dies`, `redemption_kehleyr_ok`, `redemption_kehleyr_wounded`, `redemption_worf_confronts`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
