# Famine!

- **Type:** Event
- **ID:** `fircon.1261`
- **Listed in:** [Events > fircon](https://www.stnewhorizons.org/ai/events/groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1261](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1261)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** Famine! (text key `fircon.1261.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_alien_cavemen` ([image](https://www.stnewhorizons.org/pictures/alien_cavemen.webp))
- **Source file:** `first_contact_dlc_events.txt`

## Description

The settlements on \[From.Owner.Capital.GetName\] have been experiencing agricultural difficulties. Recent crop failures could lead to conflicts over food. This is a critical moment in the development of a young society.

Whether they choose to come together in their time of need, or to turn against each other, their decisions now will have a strong bearing on who they ultimately become.

Unfortunately, no matter which course is taken, they are entering a period of extreme hardship.

## Trigger Conditions

The event can only fire if:

- Target "pre ftl planet" exists
- Target "pre ftl species" exists
- Target "pre ftl country" exists
- **Not:** Country flag *"fircon_1260_fired"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"fircon_1260_fired"* (1800 days)
- Set country flag *"society_insights"*
- **Set Predictive Observation Insight:**
  - +10 VALUE
- Remember this as target *"observation_post_owner"*

## Options (3)

1. We will not interfere with the natural course of their development.
2. We have a moral obligation to help.
3. We will reduce their need for food...

## Option 1 of 3: We will not interfere with the natural course of their development.

Button text key: `fircon.1261.a`

### Effects

- **Add Observation Insight Effect:**
  - +10 VALUE
  - OUTPOST: Event Target:Pre Ftl Planet.Observation Outpost
- **Observation Breach Effect:**
  - RESOLUTION: Exploitation Act
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 12`
  - `min = 250`
  - `max = 100000`
- Apply modifier **"Show Some Restraint"** for 360 days
- ***Behind the scenes:***
  - **The source -> The owner:**
    - **Weighted Random Owned Pop Group:**
      - Kill Single Pop: **yes**
    - **If the following is true:**
      - **Target "pre ftl species":**
        - Is Lithoid: **no**
    - **Then do:**
      - Apply modifier **"Food Crisis!"** for 360 days
    - **Otherwise:**
      - Apply modifier **"Rock Crisis!"** for 360 days
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain

## Option 2 of 3: We have a moral obligation to help.

Button text key: `fircon.1261.b`

### Requires

The option can only be picked if:

- **The owner:**
  - **If the following is true:**
    - **Target "pre ftl species":**
      - Is Lithoid: **no**
  - **Then do:**
    - **Resource Stockpile Compare:**
      - Resource: Food
      - Value: at least 50
  - **Otherwise:**
    - **Resource Stockpile Compare:**
      - Resource: Minerals
      - Value: at least 50

### Effects

- **Add Observation Insight Effect:**
  - +10 VALUE
  - OUTPOST: Event Target:Pre Ftl Planet.Observation Outpost
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act
- ***Behind the scenes:***
  - Trigger event [fircon.1262](https://www.stnewhorizons.org/ai/events/fircon.1262.md) after 360 days
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain
- **If the following is true:**
  - **Target "pre ftl species":**
    - Is Lithoid: **no**
- **Then do:**
  - Tiny Fixed Food Cost: **yes**
- **Otherwise:**
  - Small Fixed Minerals Cost: **yes**

### Triggers events

- [The Famine is Over!](https://www.stnewhorizons.org/ai/events/fircon.1262.md) (`fircon.1262`)

## Option 3 of 3: We will reduce their need for food...

Button text key: `fircon.1261.c`

### Shows if

The option is only shown if:

- Has civic **Devouring Swarm** OR Has origin **Necrophage**

### Effects

- **The source -> The owner:**
  - **Weighted Random Owned Pop Group:**
    - Kill Single Pop: **yes**
- **If the following is true:**
  - **Target "pre ftl species":**
    - Is Lithoid: **no**
- **Then do:**
  - Small Fixed Food Reward: **yes**
- **Otherwise:**
  - Small Fixed Minerals Reward: **yes**
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act
- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain

## After Effects

Executed after the player has picked an option (whichever it is):

- Set Observation Events Unlocked: **yes**

## Triggered By (1)

Events that fire this event:

- [`fircon.1260`](https://www.stnewhorizons.org/ai/events/fircon.1260.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Famine is Over!](https://www.stnewhorizons.org/ai/events/fircon.1262.md) (`fircon.1262`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`fircon.1260`](https://www.stnewhorizons.org/ai/events/fircon.1260.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fircon.1260`](https://www.stnewhorizons.org/ai/events/fircon.1260.md)
- depth 1: [Famine!](https://www.stnewhorizons.org/ai/events/fircon.1261.md) (`fircon.1261`) <- **this event**
- depth 2: [The Famine is Over!](https://www.stnewhorizons.org/ai/events/fircon.1262.md) (`fircon.1262`)

## Flags set by this event

`fircon_1260_fired`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
