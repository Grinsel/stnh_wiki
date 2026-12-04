# Phase Interlock Specialization

- **Type:** Event
- **ID:** `STH_technology.1030`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1030](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Phase Interlock Specialization (text key `STH_technology.1030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\], and I've been leading a team researching the modification of weapon systems and interlocks. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue which could change the unique ways our weapons operate.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Phase Interlocker Customisation
- **Not:** Country flag *"tech_phase_interlocker_spec_decision"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**
- Set country flag *"tech_phase_interlocker_spec_decision"*

## Options (5)

1. Can you provide more information?
2. Improved Shield Damage
3. Improved Hull Damage
4. Improved Armour Damage
5. Ask again in six months.

## Option 1 of 5: Can you provide more information?

Button text key: `STH_technology.1030.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in phase interlock technology, we must decide between three design philosophies for our weapon interlocks. Shield Damage: Weapons will be adjusted in order to combat enemy shields more effectively. Hull Damage: Weapons will be adjusted in order to breach enemy hulls more effectively. Armour Damage: Weapons will be adjusted in order to disrupt and destroy enemy armour more effectively.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 5: Improved Shield Damage

Button text key: `STH_technology.1030.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Shield Damage Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 3 of 5: Improved Hull Damage

Button text key: `STH_technology.1030.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Hull Damage Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 4 of 5: Improved Armour Damage

Button text key: `STH_technology.1030.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Armor Damage Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 5 of 5: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1030](https://www.stnewhorizons.org/ai/events/STH_technology.1030.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Phase Interlock Specialization](https://www.stnewhorizons.org/ai/events/STH_technology.1030.md) (`STH_technology.1030`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (2)

Events that fire this event:

- [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) - via its own effects (not a specific option)
- [Phase Interlock Specialization](https://www.stnewhorizons.org/ai/events/STH_technology.1030.md) (`STH_technology.1030`) - via option 5 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Phase Interlock Specialization](https://www.stnewhorizons.org/ai/events/STH_technology.1030.md) (`STH_technology.1030`) - from option 5

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md)
- depth 1: [Phase Interlock Specialization](https://www.stnewhorizons.org/ai/events/STH_technology.1030.md) (`STH_technology.1030`) <- **this event**

## Flags set by this event

`tech_phase_interlocker_spec_decision`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
