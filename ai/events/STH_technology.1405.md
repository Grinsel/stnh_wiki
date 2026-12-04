# Galactic Sponsorship

- **Type:** Event
- **ID:** `STH_technology.1405`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1405](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1405)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Galactic Sponsorship (text key `STH_technology.1405.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\], and I've been leading a team investigating Galactic Sponsorship. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Galactic Sponsorship Programme

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**

## Options (4)

1. Can you provide more information?
2. Physics Sponsorship
3. Society Sponsorship
4. Engineering Sponsorship

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following the research of our Sponsorship programme, we must decide which branch to offer the sponsorship to. Physics: This will improve our research into technologies in the physics branch. Society: This will improve our research into technologies in the society branch. Engineering: This will improve our research into technologies in the engineering branch.

## Option 2 of 4: Physics Sponsorship

Button text key: `STH_technology.1405.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Galactic Sponsorship Physics
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 3 of 4: Society Sponsorship

Button text key: `STH_technology.1405.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Galactic Sponsorship Society
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 4 of 4: Engineering Sponsorship

Button text key: `STH_technology.1405.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Galactic Sponsorship Engineering
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (1)

Events that fire this event:

- [`STH_technology.1`](https://www.stnewhorizons.org/ai/events/STH_technology.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_technology.1`](https://www.stnewhorizons.org/ai/events/STH_technology.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.1`](https://www.stnewhorizons.org/ai/events/STH_technology.1.md)
- depth 1: [Xeno-relations Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1009.md) (`STH_technology.1009`)
- depth 1: [Destroyer Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1100.md) (`STH_technology.1100`)
- depth 1: [Galactic Sponsorship](https://www.stnewhorizons.org/ai/events/STH_technology.1405.md) (`STH_technology.1405`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
