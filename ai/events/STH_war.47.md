# Defector wishes to talk to us

- **Type:** Event
- **ID:** `STH_war.47`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.47](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.47)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Defector wishes to talk to us (text key `STH_war.47.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_war_events.txt`

## Description

\[Root.GetRulerName\], your timely intervention has come in the opportune moment, my research and my life is far too valuable to waste working for my former empire. I feel that I can accomplish far more with your resources, but first we must win this war and I will make sure that this is done. With me by your side we cannot lose! But my loyalty comes at a price, you cannot expect me to risk my life for nothing..?

## Options (5)

1. Why have you chosen now to defect?
2. How can you help us?
3. We saved you, now you will join us!
4. Fine, we will pay your demands.
5. Execute the turncloak!

## Option 1 of 5: Why have you chosen now to defect?

Button text key: `STH_war.47.a`

### Effects

- **Response text:** My government were wasting my talents, I can achieve great things in your science labs. With me working for you we can crush any of our enemies.
- *Dialog only - no gameplay effects*

## Option 2 of 5: How can you help us?

Button text key: `STH_war.47.b`

### Effects

- **Response text:** For the right price you can have access to all my research and intel on my former empire, plus the most valuable asset is me.
- *Dialog only - no gameplay effects*

## Option 3 of 5: We saved you, now you will join us!

Button text key: `STH_war.47.c`

### Effects

- **The owner:**
  - Set country flag *"sth_war_defector_forcedjoin"* (360 days)
- **The owner:**
  - Colossal Fixed Unity Reward: **yes**
- **Randomly choose one of:**
  - **30:**
    - **Randomly choose one of:**
      - **50:**
        - Trigger event [STH_war.48](https://www.stnewhorizons.org/ai/events/STH_war.48.md) after 3 days
      - **50:**
        - Trigger event [STH_war.49](https://www.stnewhorizons.org/ai/events/STH_war.49.md) after 3 days
  - **70:**
    - Trigger event [STH_war.50](https://www.stnewhorizons.org/ai/events/STH_war.50.md) after 3 days

### Triggers events

- [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`)
- [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`)
- [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.50.md) (`STH_war.50`)

### Flags set

`sth_war_defector_forcedjoin`

## Option 4 of 5: Fine, we will pay your demands.

Button text key: `STH_war.47.d`

### Effects

- **The owner:**
  - Set country flag *"sth_war_defector_payjoin"* (360 days)
- **Randomly choose one of:**
  - **70:**
    - **Randomly choose one of:**
      - **50:**
        - Trigger event [STH_war.48](https://www.stnewhorizons.org/ai/events/STH_war.48.md) after 3 days
      - **50:**
        - Trigger event [STH_war.49](https://www.stnewhorizons.org/ai/events/STH_war.49.md) after 3 days
  - **30:**
    - Trigger event [STH_war.50](https://www.stnewhorizons.org/ai/events/STH_war.50.md) after 3 days
- **The owner:**
  - Gain Minerals +1000, Energy Credits -1000

### Triggers events

- [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`)
- [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`)
- [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.50.md) (`STH_war.50`)

### Flags set

`sth_war_defector_payjoin`

## Option 5 of 5: Execute the turncloak!

Button text key: `STH_war.47.e`

### Shows if

The option is only shown if:

- **Any one of:**
  - Has **Fanatic Genocidal** ethic
  - Has **Genocidal** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Militarist** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

### Effects

- **The owner:**
  - Set country flag *"sth_war_defector_kill"*
- **Target "defectorLeader2":**
  - **Kill leader:**
    - Show Notification: **yes**
- Trigger event [STH_war.49](https://www.stnewhorizons.org/ai/events/STH_war.49.md) after 3 days
- **The owner:**
  - Gain Minerals +1000, Influence -100

### Triggers events

- [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`)

### Flags set

`sth_war_defector_kill`

## Triggered By (1)

Events that fire this event:

- [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.45.md) (`STH_war.45`) - via option 1 "Let's speak with him."

## Triggers (3)

Events this event fires:

- [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`) - from option 3, option 4
- [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`) - from option 3, option 4, option 5
- [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.50.md) (`STH_war.50`) - from option 3, option 4

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`)
- depth 1: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.46.md) (`STH_war.46`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`)
- depth 3: [Mission Complete](https://www.stnewhorizons.org/ai/events/STH_war.54.md) (`STH_war.54`)
- depth 3: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`) <- **this event**
- depth 4: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.45.md) (`STH_war.45`)
- depth 4: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.50.md) (`STH_war.50`)
- depth 5: [The ship has been sabotaged](https://www.stnewhorizons.org/ai/events/STH_war.51.md) (`STH_war.51`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.52.md) (`STH_war.52`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.53.md) (`STH_war.53`)

## Flags set by this event

`sth_war_defector_forcedjoin`, `sth_war_defector_kill`, `sth_war_defector_payjoin`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
