# Defector operation successfully completed

- **Type:** Event
- **ID:** `STH_war.49`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.49](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.49)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Defector operation successfully completed (text key `STH_war.49.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defectorRomulan` ([image](https://www.stnewhorizons.org/pictures/defectorRomulan.webp))
- **Source file:** `STH_war_events.txt`

## Description

The defector was true to their word and has provided us with survey information and critical research which will aide our scientific research greatly. As part of the bargain they have asked to be given access to a shuttle and allowed to find a home within our borders.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **Target "defectorLeader":**
    - **Kill leader:**
      - Show Notification: **no**
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "war country defector"
    - **Is Surveyed:**
      - Who: Root.Owner
      - Status: **no**
  - Remember this as target *"enemy_system_reward_1"*
  - Set star flag *"enemy_system_reward_1"* (60 days)
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "war country defector"
    - **Is Surveyed:**
      - Who: Root.Owner
      - Status: **no**
  - Remember this as target *"enemy_system_reward_2"*
  - Set star flag *"enemy_system_reward_2"* (60 days)
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "war country defector"
    - **Is Surveyed:**
      - Who: Root.Owner
      - Status: **no**
  - Remember this as target *"enemy_system_reward_3"*
  - Set star flag *"enemy_system_reward_3"* (60 days)

## Options (1)

1. Excellent!

## Option 1 of 1: Excellent!

Button text key: `STH_war.49.a`

### Effects

- Clear Global Event Target: Defector Species
- Trigger event [STH_war.54](https://www.stnewhorizons.org/ai/events/STH_war.54.md) after 5 days
- Set country flag *"sth_war_defector_complete"* (1080 days)
- **The owner:**
  - Gain Influence +100, Engineering Research +5000
- **Pick a random system:**
  - **Where:**
    - Star flag *"enemy_system_reward_1"* is set
  - **Every System Planet:**
    - **Set Surveyed:**
      - Surveyed: **yes**
- **Pick a random system:**
  - **Where:**
    - Star flag *"enemy_system_reward_2"* is set
  - **Every System Planet:**
    - **Set Surveyed:**
      - Surveyed: **yes**
- **Pick a random system:**
  - **Where:**
    - Star flag *"enemy_system_reward_3"* is set
  - **Every System Planet:**
    - **Set Surveyed:**
      - Surveyed: **yes**

### Triggers events

- [Mission Complete](https://www.stnewhorizons.org/ai/events/STH_war.54.md) (`STH_war.54`)

### Flags set

`sth_war_defector_complete`

## Triggered By (2)

Events that fire this event:

- [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.46.md) (`STH_war.46`) - via option 4 "The intel you provide will aid us."
- [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`) - via option 3 "We saved you, now you will join us!", option 4 "Fine, we will pay your demands.", option 5 "Execute the turncloak!"

## Triggers (1)

Events this event fires:

- [Mission Complete](https://www.stnewhorizons.org/ai/events/STH_war.54.md) (`STH_war.54`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`)
- depth 1: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.46.md) (`STH_war.46`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`) <- **this event**
- depth 3: [Mission Complete](https://www.stnewhorizons.org/ai/events/STH_war.54.md) (`STH_war.54`)
- depth 3: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`)
- depth 4: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.45.md) (`STH_war.45`)
- depth 4: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.50.md) (`STH_war.50`)
- depth 5: [The ship has been sabotaged](https://www.stnewhorizons.org/ai/events/STH_war.51.md) (`STH_war.51`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.52.md) (`STH_war.52`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.53.md) (`STH_war.53`)

## Flags set by this event

`enemy_system_reward_1`, `enemy_system_reward_2`, `enemy_system_reward_3`, `sth_war_defector_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
