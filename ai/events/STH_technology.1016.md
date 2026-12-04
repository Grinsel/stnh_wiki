# Polaron Torpedo Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1016`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1016](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Polaron Torpedo Technology Breakthrough (text key `STH_technology.1016.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading a team researching advanced polaron torpedo weapons technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Advanced Polaron Warhead Technology
- Uses Polaron Torp: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**

## Options (4)

1. Can you provide more information?
2. Heavy Polaron Torpedo
3. Rapid Polaron Torpedo Launcher
4. Ask again in six months.

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, recently we have seen several breakthrough in warhead theory and design. We now must make a decision between these technological paths. Heavy Polaron Torpedo: By selecting this specialisation, we order our scientists to focus their energies to develop polaron torpedoes that have a larger charge but has a longer reload time. Rapid Polaron Torpedo Launcher: By selecting this specialisation, we order our scientists to focus their energies to develop polaron torpedoes that cycle more rapidly but have lower charge per torpedo.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Heavy Polaron Torpedo

Button text key: `STH_technology.1014.e`

### Requires

The option can only be picked if:

- Polaron Torpedo Users This option is only available to empires which utilise polaron torpedos.

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Heavy Polaron Torpedo

## Option 3 of 4: Rapid Polaron Torpedo Launcher

Button text key: `STH_technology.1014.f`

### Requires

The option can only be picked if:

- Polaron Torpedo Users This option is only available to empires which utilise polaron torpedos.

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Rapid Polaron Torpedo Launcher

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1016](https://www.stnewhorizons.org/ai/events/STH_technology.1016.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Polaron Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1016.md) (`STH_technology.1016`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (2)

Events that fire this event:

- [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) - via its own effects (not a specific option)
- [Polaron Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1016.md) (`STH_technology.1016`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Polaron Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1016.md) (`STH_technology.1016`) - from option 4

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md)
- depth 1: [Polaron Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1016.md) (`STH_technology.1016`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
