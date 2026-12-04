# Propulsion Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1012`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1012](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Propulsion Technology Breakthrough (text key `STH_technology.1012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading a team researching advanced propulsion technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**

## Options (4)

1. Can you provide more information?
2. High Energy Impulse Thrusters
3. Low Temperature Thrusters
4. Ask again in six months.

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, recently we have seen several breakthrough in propulsion theory and design, including maneuvering thrusters as well as main sub-light engine units. We now must make a decision between 2 technological paths. High-Energy Impulse Thrusters: By selecting this specialisation, we order our scientists to focus their energies to develop thrusters and engines that produce the maximum amount of possible acceleration, at the expense of everything else. The results are some of the fastest ships in the fleet. Your ships could close the distance to the enemy quite quickly. However, they will not be as nimble. Low-Temperature Thrusters: Sacrificing speed for the sake of lower emission signature and power consumption, this path of thrusters allow ships a decent speed while being able to evade enemy's sensors. Ships equipped with these engines would be more expensive and slower, but they will enjoy slightly higher evasion chances due to their smaller energy signature.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: High Energy Impulse Thrusters

Button text key: `STH_technology.1012.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: High-Gain Impulse Thruster
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 9999`

## Option 3 of 4: Low Temperature Thrusters

Button text key: `STH_technology.1012.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Low Temperature Thruster
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1012](https://www.stnewhorizons.org/ai/events/STH_technology.1012.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Propulsion Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1012.md) (`STH_technology.1012`)

## Triggered By (2)

Events that fire this event:

- [`STH_technology.11`](https://www.stnewhorizons.org/ai/events/STH_technology.11.md) - via its own effects (not a specific option)
- [Propulsion Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1012.md) (`STH_technology.1012`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Propulsion Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1012.md) (`STH_technology.1012`) - from option 4

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_technology.11`](https://www.stnewhorizons.org/ai/events/STH_technology.11.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.11`](https://www.stnewhorizons.org/ai/events/STH_technology.11.md)
- depth 1: [Propulsion Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1012.md) (`STH_technology.1012`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
