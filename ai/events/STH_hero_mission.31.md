# Android Research

- **Type:** Event
- **ID:** `STH_hero_mission.31`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.31](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Android Research (text key `STH_hero_mission.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

Bah, what is it with you \[Root.GetName\] types always disturbing by work? Argh whilst you are here you may as well know that I have made good progress with my positronic masterpiece and have reached the point where I now need to set the focus of my creation and seeing as you so rudely interrupted me, let me hear what you have to say.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 181
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 32
- **For any owned leader where:**
  - Leader flag *"nooniensoong"* is set
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Nooniensoong Planet Selected
  - The leader exists
  - **The leader:**
    - Leader flag *"nooniensoong"* is set

## Options (3)

1. Focus on incorporating Emotions.
2. Focus on imbuing with wonder for humanity.
3. Focus on creating a basic model.

## Option 1 of 3: Focus on incorporating Emotions.

Button text key: `STH_hero_mission.31.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"nooniensoong_preference_lore"*
  - Trigger event [STH_hero_mission.32](https://www.stnewhorizons.org/ai/events/STH_hero_mission.32.md) after 2880 days (random delay up to 60 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x100)** if Is Evil Earth Empire:

### Triggers events

- [Lost Contact with Colony](https://www.stnewhorizons.org/ai/events/STH_hero_mission.32.md) (`STH_hero_mission.32`)

### Flags set

`nooniensoong_preference_lore`

## Option 2 of 3: Focus on imbuing with wonder for humanity.

Button text key: `STH_hero_mission.31.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"nooniensoong_preference_data"*
  - Trigger event [STH_hero_mission.32](https://www.stnewhorizons.org/ai/events/STH_hero_mission.32.md) after 2880 days (random delay up to 60 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **Blocked** if Is Evil Earth Empire:
- **More likely (x1000)** if Canon Mode Activated:

### Triggers events

- [Lost Contact with Colony](https://www.stnewhorizons.org/ai/events/STH_hero_mission.32.md) (`STH_hero_mission.32`)

### Flags set

`nooniensoong_preference_data`

## Option 3 of 3: Focus on creating a basic model.

Button text key: `STH_hero_mission.31.c`

### Effects

- ***Behind the scenes:***
  - Set country flag *"nooniensoong_preference_b4"*
  - Trigger event [STH_hero_mission.32](https://www.stnewhorizons.org/ai/events/STH_hero_mission.32.md) after 2880 days (random delay up to 60 days)

### Triggers events

- [Lost Contact with Colony](https://www.stnewhorizons.org/ai/events/STH_hero_mission.32.md) (`STH_hero_mission.32`)

### Flags set

`nooniensoong_preference_b4`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Lost Contact with Colony](https://www.stnewhorizons.org/ai/events/STH_hero_mission.32.md) (`STH_hero_mission.32`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Android Research](https://www.stnewhorizons.org/ai/events/STH_hero_mission.31.md) (`STH_hero_mission.31`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Android Research](https://www.stnewhorizons.org/ai/events/STH_hero_mission.31.md) (`STH_hero_mission.31`) <- **this event**
- depth 1: [Lost Contact with Colony](https://www.stnewhorizons.org/ai/events/STH_hero_mission.32.md) (`STH_hero_mission.32`)

## Flags set by this event

`nooniensoong_preference_b4`, `nooniensoong_preference_data`, `nooniensoong_preference_lore`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
