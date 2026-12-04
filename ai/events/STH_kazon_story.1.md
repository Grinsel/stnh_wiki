# Sects Apart

- **Type:** Event
- **ID:** `STH_kazon_story.1`
- **Listed in:** [Events > STH_kazon_story](https://www.stnewhorizons.org/ai/events/groups/sth-kazon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kazon_story&selectedEvent=STH_kazon_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_kazon_story&selectedEvent=STH_kazon_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kazon_story` (faction: kazon, category: story, 6 events)
- **Title:** Sects Apart (text key `STH_kazon_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kazonCruiser` ([image](https://www.stnewhorizons.org/pictures/kazonCruiser.webp))
- **Source file:** `STH_kazon_story_events.txt`

## Description

Infighting gnaws away at the heart of the Kazon society, where several of the Sect leaders have begun to openly voice their opposition to \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s government.

Without an outside enemy to overcome, infighting soon overtakes all else on \[Root.Capital.GetName\].

The Majes await \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s response.

## Trigger Conditions

The event can only fire if:

- Country flag *"kazon_sects"* is set
- Is at peace
- **Not:** Country flag *"recent_civil_war"* is set
- Owned planets: more than 2
- Fleet power: more than 1500

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_civil_war"* (18000 days)
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
  - Remember this as target *"rebelPlanet1"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - **Not:** Is the same as Target "rebelPlanet1"
  - Remember this as target *"rebelPlanet2"*

## Options (3)

1. We must do all we can to preserve the integrity of Kazon space!
2. Now is not the time for Kazon to fight Kazon.
3. Let them try!

## Option 1 of 3: We must do all we can to preserve the integrity of Kazon space!

Button text key: `STH_kazon_story.1.a`

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 499

### Effects

- Colossal Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - Trigger event [STH_kazon_story.2](https://www.stnewhorizons.org/ai/events/STH_kazon_story.2.md) after 180 days (random delay up to 20 days)
    - **25:**
      - Trigger event [STH_kazon_story.3](https://www.stnewhorizons.org/ai/events/STH_kazon_story.3.md) after 180 days (random delay up to 20 days)
    - **50:**
      - Trigger event [STH_kazon_story.4](https://www.stnewhorizons.org/ai/events/STH_kazon_story.4.md) after 180 days (random delay up to 20 days)

### Triggers events

- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.2.md) (`STH_kazon_story.2`)
- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.3.md) (`STH_kazon_story.3`)
- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.4.md) (`STH_kazon_story.4`)

## Option 2 of 3: Now is not the time for Kazon to fight Kazon.

Button text key: `STH_kazon_story.1.b`

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 249

### Effects

- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - Trigger event [STH_kazon_story.2](https://www.stnewhorizons.org/ai/events/STH_kazon_story.2.md) after 180 days (random delay up to 20 days)
    - **33:**
      - Trigger event [STH_kazon_story.3](https://www.stnewhorizons.org/ai/events/STH_kazon_story.3.md) after 180 days (random delay up to 20 days)
    - **33:**
      - Trigger event [STH_kazon_story.4](https://www.stnewhorizons.org/ai/events/STH_kazon_story.4.md) after 180 days (random delay up to 20 days)

### Triggers events

- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.2.md) (`STH_kazon_story.2`)
- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.3.md) (`STH_kazon_story.3`)
- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.4.md) (`STH_kazon_story.4`)

## Option 3 of 3: Let them try!

Button text key: `STH_kazon_story.1.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_kazon_story.2](https://www.stnewhorizons.org/ai/events/STH_kazon_story.2.md) after 180 days (random delay up to 20 days)
    - **50:**
      - Trigger event [STH_kazon_story.3](https://www.stnewhorizons.org/ai/events/STH_kazon_story.3.md) after 180 days (random delay up to 20 days)

### Triggers events

- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.2.md) (`STH_kazon_story.2`)
- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.3.md) (`STH_kazon_story.3`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (3)

Events this event fires:

- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.2.md) (`STH_kazon_story.2`) - from option 1, option 2, option 3
- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.3.md) (`STH_kazon_story.3`) - from option 1, option 2, option 3
- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.4.md) (`STH_kazon_story.4`) - from option 1, option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.1.md) (`STH_kazon_story.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.1.md) (`STH_kazon_story.1`) <- **this event**
- depth 1: [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.2.md) (`STH_kazon_story.2`)
- depth 1: [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.3.md) (`STH_kazon_story.3`)
- depth 1: [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.4.md) (`STH_kazon_story.4`)

## Flags set by this event

`recent_civil_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
