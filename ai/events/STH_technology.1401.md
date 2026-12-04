# Interceptor Prototype

- **Type:** Event
- **ID:** `STH_technology.1401`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1401](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1401)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Interceptor Prototype (text key `STH_technology.1401.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

Jolan Tru \[Root.GetRulerTitle\] \[Root.GetRulerName\]. It is I, Science Head \[scientist.GetName\], reporting on schedule. The design division would like to inform you that the designs for the new prototype have been completed and offer much more than we initially anticipated. The design has numerous advantages we can pursue to ensure our vessels are far superior than our foes. Which avenue do you wish us to develop further?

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
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following the research and development of our prototype, we have found numerous improvements that could be taken to improve the design of all Interceptor archetype ships. Streamline Production: The design of all archetype ships will be streamlined, resulting in an improved build speed at our shipyards. (+50% Faster Build Speed) Reduced Material: Superfluous compartments and systems can be removed, resulting in a lower material cost to build all archetype ships. (-10% Alloys Build Cost) Reinforced Hull: Initial testing shows some weak areas of the hull of all archetype ships that can be reinforced in order to boost overall structural integrity. (+250 Hull)

## Option 2 of 5: Streamline Production

Button text key: `STH_technology.1100.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Interceptor Prototype
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 3 of 5: Reduce Material Cost

Button text key: `STH_technology.1100.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Interceptor Prototype
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 4 of 5: Reinforced Hull

Button text key: `STH_technology.1100.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Interceptor Prototype
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 5 of 5: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1401](https://www.stnewhorizons.org/ai/events/STH_technology.1401.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Interceptor Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1401.md) (`STH_technology.1401`)

## Triggered By (2)

Events that fire this event:

- [`STH_technology.4`](https://www.stnewhorizons.org/ai/events/STH_technology.4.md) - via its own effects (not a specific option)
- [Interceptor Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1401.md) (`STH_technology.1401`) - via option 5 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Interceptor Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1401.md) (`STH_technology.1401`) - from option 5

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_technology.4`](https://www.stnewhorizons.org/ai/events/STH_technology.4.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.4`](https://www.stnewhorizons.org/ai/events/STH_technology.4.md)
- depth 1: [Interceptor Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1401.md) (`STH_technology.1401`) <- **this event**
- depth 1: [Warbird Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1402.md) (`STH_technology.1402`)
- depth 1: [Starbird Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1403.md) (`STH_technology.1403`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
