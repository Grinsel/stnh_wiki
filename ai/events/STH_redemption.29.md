# Duras finds K'Ehleyr alone

- **Type:** Event
- **ID:** `STH_redemption.29`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.29](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.29)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Duras finds K'Ehleyr alone (text key `STH_redemption.29.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_redemption3` ([image](https://www.stnewhorizons.org/pictures/redemption3.webp))
- **Source file:** `STH_redemption_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

As Ambassador K'Ehleyr downloads the evidence and prepares to take it to her superiors, the door to her quarters opens, and a tall and dangerous figure enters the room, Duras armed with a vicious-looking d'k tahg blade. He advances on the Ambassador, with a cruel smile, uttering the words 'this evidence can go no further'.

The two warriors trade blows, but Duras is stronger and more experienced, in the end K'Ehleyr lies mortally wounded and Duras has his prize.

**Condition** (this text is used if):

- Country flag *"redemption_kehleyr_dies"* is set

## Description variant 2 of 3

As Ambassador K'Ehleyr downloads the evidence and prepares to take it to her superiors, the door to her quarters opens, and a tall and dangerous figure enters the room, Duras armed with a vicious-looking d'k tahg blade. He advances on the Ambassador, with a cruel smile, uttering the words 'this evidence can go no further'.

The two warriors trade blows, but although Duras is stronger and more experienced, K'Ehleyr has something truly powerful to fight for and is able to hold her ground forcing Duras to use tactics unworthy of a Klingon warror... but it gets the job done.

K'Ehleyr lays crippled on the floor and Duras, evidence in hand makes a hasty retreat.

**Condition** (this text is used if):

- Country flag *"redemption_kehleyr_wounded"* is set

## Description variant 3 of 3

As Ambassador K'Ehleyr downloads the evidence and prepares to take it to her superiors, the door to her quarters opens, and a tall and dangerous figure enters the room, Duras armed with a vicious-looking d'k tahg blade. He advances on the Ambassador, with a cruel smile, uttering the words 'this evidence can go no further'.

The two warriors trade blows, the fight is fierce, two warriors with everything to lose fighting with all their might.

When it is clear that Duras cannot win he changes tact and manages to target the evidence with a well aimed shot from his Disrupter, the explosion from the console knocking the Ambassador to thr ground, whilst Duras makes his escape.

**Condition** (this text is used if):

- Country flag *"redemption_kehleyr_ok"* is set

## Options (4)

1. Ambassador K'Ehleyr has been murdered.
2. Ambassador K'Ehleyr dies in the arms of Worf.
3. Ambassador K'Ehleyr lies critically wounded.
4. Ambassador K'Ehleyr lies unconscious.

## Option 1 of 4: Ambassador K'Ehleyr has been murdered.

Button text key: `STH_redemption.29.a`

### Shows if

The option is only shown if:

- Country flag *"redemption_kehleyr_dies"* is set

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"kehleyr"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"redemption_worf_confronts"* is set
  - **Then do:**
    - Trigger event [STH_redemption.30](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) after 1 days
  - **Otherwise:**
    - Trigger event [STH_redemption.37](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) after 1 days

### Triggers events

- [Right of Vengance](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) (`STH_redemption.30`)
- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)

## Option 2 of 4: Ambassador K'Ehleyr dies in the arms of Worf.

Button text key: `STH_redemption.29.d`

### Shows if

The option is only shown if:

- Country flag *"redemption_kehleyr_dies"* is set
- Country flag *"redemption_worf_confronts"* is set

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"kehleyr"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"redemption_worf_confronts"* is set
  - **Then do:**
    - Trigger event [STH_redemption.30](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) after 1 days
  - **Otherwise:**
    - Trigger event [STH_redemption.37](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) after 1 days

### Triggers events

- [Right of Vengance](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) (`STH_redemption.30`)
- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)

## Option 3 of 4: Ambassador K'Ehleyr lies critically wounded.

Button text key: `STH_redemption.29.b`

### Shows if

The option is only shown if:

- Country flag *"redemption_kehleyr_wounded"* is set

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"kehleyr"* is set
  - Gain trait: **Maimed**
  - Gain trait: **Post-traumatic Stress**
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"redemption_worf_confronts"* is set
  - **Then do:**
    - Trigger event [STH_redemption.30](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) after 1 days
  - **Otherwise:**
    - Trigger event [STH_redemption.37](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) after 1 days

### Triggers events

- [Right of Vengance](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) (`STH_redemption.30`)
- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)

## Option 4 of 4: Ambassador K'Ehleyr lies unconscious.

Button text key: `STH_redemption.29.c`

### Shows if

The option is only shown if:

- Country flag *"redemption_kehleyr_ok"* is set

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"kehleyr"* is set
  - +250 Add Experience
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"redemption_worf_confronts"* is set
  - **Then do:**
    - Trigger event [STH_redemption.30](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) after 1 days
  - **Otherwise:**
    - Trigger event [STH_redemption.37](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) after 1 days

### Triggers events

- [Right of Vengance](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) (`STH_redemption.30`)
- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)

## Triggered By (1)

Events that fire this event:

- [Evidence against Duras](https://www.stnewhorizons.org/ai/events/STH_redemption.28.md) (`STH_redemption.28`) - via option 3 "Send Worf to confront Duras.", option 4 "Send K'Ehleyr to confront Duras.", option 5 "Send K'Ehleyr alone."

## Triggers (2)

Events this event fires:

- [Right of Vengance](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) (`STH_redemption.30`) - from option 1, option 2, option 3, option 4
- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [Duras finds K'Ehleyr alone](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) (`STH_redemption.29`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
