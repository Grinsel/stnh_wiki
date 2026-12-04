# Destroyer Prototype

- **Type:** Event
- **ID:** `STH_technology.1100`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1100](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Destroyer Prototype (text key `STH_technology.1100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading the design team onboard the new prototype. I'm pleased to announce that the prototype is complete and offers us a number of potential applications to pursue which could change the unique way our vessel is produced.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Next-Level Destroyer Prototype

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**

## Options (4)

1. Can you provide more information?
2. Streamline Production
3. Reduce Material Cost
4. Reinforced Hull

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following the research and development of our prototype vessel, we have found numerous improvements that could be taken to improve the design. Streamline Production: The design of the vessel will be streamlined, resulting in an improved build speed at our shipyards. (+50% Faster Build Speed) Reduced Material: Superfluous compartments and systems can be removed, resulting in a lower material cost to build the vessel. (-10% Alloys Build Cost) Reinforced Hull: Initial testing shows some weak areas of the hull that can be reinforced in order to boost overall structural integrity. (+250 Hull)

## Option 2 of 4: Streamline Production

Button text key: `STH_technology.1100.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Advanced Destroyer Construction Methods
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 3 of 4: Reduce Material Cost

Button text key: `STH_technology.1100.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Advanced Destroyer Construction Methods
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 4 of 4: Reinforced Hull

Button text key: `STH_technology.1100.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Advanced Destroyer Construction Methods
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
- depth 1: [Destroyer Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1100.md) (`STH_technology.1100`) <- **this event**
- depth 1: [Galactic Sponsorship](https://www.stnewhorizons.org/ai/events/STH_technology.1405.md) (`STH_technology.1405`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
