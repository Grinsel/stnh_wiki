# Battlecruiser Prototype

- **Type:** Event
- **ID:** `STH_technology.1303`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1303](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1303)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Battlecruiser Prototype (text key `STH_technology.1303.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am Sutai \[scientist.GetName\] reporting as ordered. We have almost finished designing the new prototype of our latest vessels to carry our warriors into battle, which exceed expectations so far. The Great Houses all seek a different advantage for the new vessel, but in the interests of the \[Root.GetName\], which avenue do you want the Imperial Fleet to pursue?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**

## Options (5)

1. Can you provide more information?
2. Streamline Production
3. Reduce Material Cost
4. Reinforced Hull
5. Ask again in six months.

## Option 1 of 5: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following the research and development of our prototype, the Great Houses are vying to offer their expertise for improvements that could be taken to improve the design of all Battlecruiser archetype ships. Streamline Production: The design of all archetype ships will be streamlined, resulting in an improved build speed at our shipyards. (+50% Faster Build Speed) Reduced Material: Superfluous compartments and systems can be removed, resulting in a lower material cost to build all archetype ships. (-10% Alloys Build Cost) Reinforced Hull: Initial testing shows some weak areas of the hull of all archetype ships that can be reinforced in order to boost overall structural integrity. (+300 Hull)

## Option 2 of 5: Streamline Production

Button text key: `STH_technology.1100.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Battlecruiser Prototype
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 3 of 5: Reduce Material Cost

Button text key: `STH_technology.1100.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Battlecruiser Prototype
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 4 of 5: Reinforced Hull

Button text key: `STH_technology.1100.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Battlecruiser Prototype
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 5 of 5: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1303](https://www.stnewhorizons.org/ai/events/STH_technology.1303.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Battlecruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1303.md) (`STH_technology.1303`)

## Triggered By (2)

Events that fire this event:

- [`STH_technology.5`](https://www.stnewhorizons.org/ai/events/STH_technology.5.md) - via its own effects (not a specific option)
- [Battlecruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1303.md) (`STH_technology.1303`) - via option 5 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Battlecruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1303.md) (`STH_technology.1303`) - from option 5

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_technology.5`](https://www.stnewhorizons.org/ai/events/STH_technology.5.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.5`](https://www.stnewhorizons.org/ai/events/STH_technology.5.md)
- depth 1: [Raptor Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1301.md) (`STH_technology.1301`)
- depth 1: [Raider Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1302.md) (`STH_technology.1302`)
- depth 1: [Battlecruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1303.md) (`STH_technology.1303`) <- **this event**
- depth 1: [Warship Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1304.md) (`STH_technology.1304`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
