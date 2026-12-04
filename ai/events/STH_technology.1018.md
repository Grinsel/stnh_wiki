# Plasma Torpedo Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1018`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1018](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1018)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Plasma Torpedo Technology Breakthrough (text key `STH_technology.1018.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading a team researching advanced plasma torpedo weapons technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Advanced Plasma Explosive Weaponry

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**

## Options (4)

1. Can you provide more information?
2. Phased Plasma Torpedo
3. Enriched Plasma Torpedo
4. Ask again in six months.

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We must make a distinctive choice between these technological paths. Phased Plasma Torpedo: By selecting this specialisation, we adapt to focus their energies to develop plasma torpdoes that do more damage to enemy shields. Enriched Plasma Torpedo: By selecting this specialisation, we adapt to focus their energies to develop plasma torpedoes that have an enriched plasma charge, delivering a heavier payload to armour.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Phased Plasma Torpedo

Button text key: `STH_technology.1018.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Phased Plasma Torpedo

## Option 3 of 4: Enriched Plasma Torpedo

Button text key: `STH_technology.1018.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Enriched Plasma Torpedo

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1018](https://www.stnewhorizons.org/ai/events/STH_technology.1018.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1018.md) (`STH_technology.1018`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (2)

Events that fire this event:

- [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) - via its own effects (not a specific option)
- [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1018.md) (`STH_technology.1018`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1018.md) (`STH_technology.1018`) - from option 4

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md)
- depth 1: [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1018.md) (`STH_technology.1018`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
