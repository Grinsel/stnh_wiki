# Imperfect Thinking

- **Type:** Event
- **ID:** `STH_borg_story.1`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Imperfect Thinking (text key `STH_borg_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgUnicomplex1` ([image](https://www.stnewhorizons.org/pictures/borgUnicomplex1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

As the \[Root.GetName\] has grown, so too has the capacity and necessity for elements of the Collective to operate in relative isolation.

This isolation is necessary to prevent recurrent decision loops and feedback paths that would otherwise emerge due to the finite speed of transwarp communications... but it comes with inherent risks to the cohesion of the Collective.

Self monitoring nodes within \[Root.Capital.GetName\] have alerted the discovery of a potentially catastrophic ethos/identity fragmentation path building across a number of secondary nodes. The effort to repair these nodes is substantial, but could prevent a fracturing of the Collective itself.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set
- Is at peace
- **Not:** Country flag *"recent_civil_war"* is set
- **Not:** Global flag *"borg_invasion_ongoing"* is set
- Owned planets: more than 10
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 125
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 75
- Used Naval Capacity Percent: more than 0.5

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_civil_war"* (50000 days)

## Options (3)

1. Expend maximum resources.
2. Expend sufficient resources.
3. Expend minimal resources.

## Option 1 of 3: Expend maximum resources.

Button text key: `STH_borg_story.1.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 4000

### Effects

- Gain Unity -4000
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - Trigger event [STH_borg_story.5](https://www.stnewhorizons.org/ai/events/STH_borg_story.5.md) after 180 days (random delay up to 20 days)
    - **65:**
      - Trigger event [STH_borg_story.2](https://www.stnewhorizons.org/ai/events/STH_borg_story.2.md) after 180 days (random delay up to 20 days)
    - **10:**
      - Trigger event [STH_borg_story.3](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) after 180 days (random delay up to 20 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 80`

### Triggers events

- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.2.md) (`STH_borg_story.2`)
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) (`STH_borg_story.3`)
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.5.md) (`STH_borg_story.5`)

## Option 2 of 3: Expend sufficient resources.

Button text key: `STH_borg_story.1.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 2000

### Effects

- Massive Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_borg_story.5](https://www.stnewhorizons.org/ai/events/STH_borg_story.5.md) after 180 days (random delay up to 20 days)
    - **55:**
      - Trigger event [STH_borg_story.2](https://www.stnewhorizons.org/ai/events/STH_borg_story.2.md) after 180 days (random delay up to 20 days)
    - **25:**
      - Trigger event [STH_borg_story.3](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) after 180 days (random delay up to 20 days)
    - **10:**
      - Trigger event [STH_borg_story.4](https://www.stnewhorizons.org/ai/events/STH_borg_story.4.md) after 180 days (random delay up to 20 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

### Triggers events

- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.2.md) (`STH_borg_story.2`)
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) (`STH_borg_story.3`)
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.4.md) (`STH_borg_story.4`)
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.5.md) (`STH_borg_story.5`)

## Option 3 of 3: Expend minimal resources.

Button text key: `STH_borg_story.1.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_borg_story.3](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) after 180 days (random delay up to 20 days)
    - **60:**
      - Trigger event [STH_borg_story.4](https://www.stnewhorizons.org/ai/events/STH_borg_story.4.md) after 180 days (random delay up to 20 days)

### Triggers events

- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) (`STH_borg_story.3`)
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.4.md) (`STH_borg_story.4`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (4)

Events this event fires:

- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.2.md) (`STH_borg_story.2`) - from option 1, option 2
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) (`STH_borg_story.3`) - from option 1, option 2, option 3
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.4.md) (`STH_borg_story.4`) - from option 2, option 3
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.5.md) (`STH_borg_story.5`) - from option 1, option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1000.md) (`STH_borg_story.1000`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1000.md) (`STH_borg_story.1000`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.2.md) (`STH_borg_story.2`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) (`STH_borg_story.3`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.4.md) (`STH_borg_story.4`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.5.md) (`STH_borg_story.5`)
- depth 2: [`STH_borg_story.6`](https://www.stnewhorizons.org/ai/events/STH_borg_story.6.md)
- depth 2: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1.md) (`STH_borg_story.1`) <- **this event**

## Flags set by this event

`recent_civil_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
