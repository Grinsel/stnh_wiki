# Right of Vengance

- **Type:** Event
- **ID:** `STH_redemption.30`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.30](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Right of Vengance (text key `STH_redemption.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Duras! I am here to claim the Right of Vengeance for your actions here today, you will die at my hands here today and pay for your crimes against K'Ehleyr and for the sins of your father against the House of Mogh.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"worfLeader"* is set
  - Remember this as target *"worfLeader"*

## Options (4)

1. What happened at Khitomer?
2. Why did K'Ehleyr have to die?
3. Today is a Good Day to Die Duras.
4. Stand Down.

## Option 1 of 4: What happened at Khitomer?

Button text key: `STH_redemption.30.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Since you will never be able to prove it, you may as well know that my father betrayed the Empire and you need me to prove that your father was not a traitor!

## Option 2 of 4: Why did K'Ehleyr have to die?

Button text key: `STH_redemption.30.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** She was collateral damage and in my way, just like you and your Federation!

## Option 3 of 4: Today is a Good Day to Die Duras.

Button text key: `STH_redemption.30.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - **Modifier:**
        - `factor = 5`
        - **For any owned leader where:**
          - Has Total Skill: at least 3
      - **Modifier:**
        - `factor = 5`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_redemption.31](https://www.stnewhorizons.org/ai/events/STH_redemption.31.md) after 2 days
    - **30:**
      - **Modifier:**
        - `factor = 5`
        - **For any owned leader where:**
          - Has Total Skill: at most 3
      - Trigger event [STH_redemption.32](https://www.stnewhorizons.org/ai/events/STH_redemption.32.md) after 2 days

### Triggers events

- [Worf Emerges Victorious](https://www.stnewhorizons.org/ai/events/STH_redemption.31.md) (`STH_redemption.31`)
- [Duras Emerges Victorious](https://www.stnewhorizons.org/ai/events/STH_redemption.32.md) (`STH_redemption.32`)

## Option 4 of 4: Stand Down.

Button text key: `STH_redemption.30.d`

### Effects

- Trigger event [STH_redemption.37](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) after 2 days

### Triggers events

- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)

## Triggered By (1)

Events that fire this event:

- [Duras finds K'Ehleyr alone](https://www.stnewhorizons.org/ai/events/STH_redemption.29.md) (`STH_redemption.29`) - via option 1 "Ambassador K'Ehleyr has been murdered.", option 2 "Ambassador K'Ehleyr dies in the arms of Worf.", option 3 "Ambassador K'Ehleyr lies critically wounded.", option 4 "Ambassador K'Ehleyr lies unconscious."

## Triggers (3)

Events this event fires:

- [Worf Emerges Victorious](https://www.stnewhorizons.org/ai/events/STH_redemption.31.md) (`STH_redemption.31`) - from option 3
- [Duras Emerges Victorious](https://www.stnewhorizons.org/ai/events/STH_redemption.32.md) (`STH_redemption.32`) - from option 3
- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`) - from option 4

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [Right of Vengance](https://www.stnewhorizons.org/ai/events/STH_redemption.30.md) (`STH_redemption.30`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
