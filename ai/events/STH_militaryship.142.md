# No emergency detected

- **Type:** Event
- **ID:** `STH_militaryship.142`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.142](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.142)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** No emergency detected (text key `STH_militaryship.142.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:research_target_2`
- **Picture:** `sth_GFX_evt_research1` ([image](https://www.stnewhorizons.org/pictures/research1.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

After arriving at the scene it becomes clear that the research station is in no real danger.

Soon after the station's head scientist contacts the rescue fleet, a little annoyed of their late arrival, and explains that they are on the verge of a great discovery and urgently need added computer power for it. But after receiving none from the government despite several pleads they made the false distress call in hopes that the rescue fleet would arrive in time and provide it.

What should we do?

## Options (5)

1. Agree to help.
2. Agree to help.
3. Agree to help.
4. Agree to help.
5. Punish the head scientist for wasting time and resources.

## Option 1 of 5: Agree to help.

Button text key: `STH_militaryship.142.a`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"research_station_help_regular"* is set

### Effects

- **Enable special project:**
  - Name: Assist the research station
  - Location: Event Target:Research Target 2
  - Owner: Root

## Option 2 of 5: Agree to help.

Button text key: `STH_militaryship.142.b`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"research_station_help_hero_admiral"* is set OR Leader flag *"research_station_help_hero_scientist"* is set

### Effects

- **Enable special project:**
  - Name: Assist the research station
  - Location: Event Target:Research Target 2
  - Owner: Root
- **Enable special project:**
  - Name: Assist the research station
  - Location: Event Target:Research Target 2
  - Owner: Root

## Option 3 of 5: Agree to help.

Button text key: `STH_militaryship.142.c`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"research_station_help_hero_engineer"* is set

### Effects

- **Enable special project:**
  - Name: Assist the research station
  - Location: Event Target:Research Target 2
  - Owner: Root

## Option 4 of 5: Agree to help.

Button text key: `STH_militaryship.142.d`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"research_station_help_hero_tal_shiar"* is set

### Effects

- **Enable special project:**
  - Name: Assist the research station
  - Location: Event Target:Research Target 2
  - Owner: Root

## Option 5 of 5: Punish the head scientist for wasting time and resources.

Button text key: `STH_militaryship.142.e`

### Effects

- Trigger event [STH_militaryship.148](https://www.stnewhorizons.org/ai/events/STH_militaryship.148.md) after 4 days

### Triggers events

- [This kind of behaviour is not tolerated](https://www.stnewhorizons.org/ai/events/STH_militaryship.148.md) (`STH_militaryship.148`)

## Triggers (1)

Events this event fires:

- [This kind of behaviour is not tolerated](https://www.stnewhorizons.org/ai/events/STH_militaryship.148.md) (`STH_militaryship.148`) - from option 5

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [No emergency detected](https://www.stnewhorizons.org/ai/events/STH_militaryship.142.md) (`STH_militaryship.142`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [No emergency detected](https://www.stnewhorizons.org/ai/events/STH_militaryship.142.md) (`STH_militaryship.142`) <- **this event**
- depth 1: [This kind of behaviour is not tolerated](https://www.stnewhorizons.org/ai/events/STH_militaryship.148.md) (`STH_militaryship.148`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
