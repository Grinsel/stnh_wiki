# Plasma Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1005`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1005](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Plasma Technology Breakthrough (text key `STH_technology.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading a team researching advanced plasma weapons technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Plasma Weaponry Breakthrough
- **Not:** Country flag *"tech_specialization_plasma_cannon_decision"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**
- Set country flag *"tech_specialization_plasma_cannon_decision"*

## Options (4)

1. Can you provide more information?
2. Tunneling Plasma Cannons
3. Compressed Plasma Cannons
4. Ask again in six months.

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in space-to-space plasma weaponry, we must decide between 2 technological paths. Tunneling Plasma Cannon: A highly potent evolution of the old-fashioned but reliable plasma cannons, quantum tunneling allows each plasma bolt to penetrate the armour of an enemy vessel. Compressed Plasma Cannon: Overcoming the basic limitations of plasma weaponry with sheer force, compressing the plasma even further creates highly volatile and destructive bolts that heavily damage the hull of enemy vessels.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Tunneling Plasma Cannons

Button text key: `STH_technology.1005.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Tunneling Plasma Cannon
    - Message: **no**

## Option 3 of 4: Compressed Plasma Cannons

Button text key: `STH_technology.1005.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Compressed Plasma Cannon
    - Message: **no**

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1005](https://www.stnewhorizons.org/ai/events/STH_technology.1005.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Plasma Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1005.md) (`STH_technology.1005`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (2)

Events that fire this event:

- [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) - via its own effects (not a specific option)
- [Plasma Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1005.md) (`STH_technology.1005`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Plasma Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1005.md) (`STH_technology.1005`) - from option 4

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md)
- depth 1: [Plasma Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1005.md) (`STH_technology.1005`) <- **this event**

## Flags set by this event

`tech_specialization_plasma_cannon_decision`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
