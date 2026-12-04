# Warp-Age Weapon Miniaturization

- **Type:** Event
- **ID:** `STH_technology.1031`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1031](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1031)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Warp-Age Weapon Miniaturization (text key `STH_technology.1031.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\], and I've been leading a team researching the miniaturization of weapon systems. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Warp-Age Weapon Miniaturisation
- **Not:** Country flag *"tech_weapon_slot_size_spec_decision"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**
- Set country flag *"tech_weapon_slot_size_spec_decision"*

## Options (5)

1. Can you provide more information?
2. Light Weapons Specialization
3. Medium Weapons Specialization
4. Heavy Weapons Specialization
5. Ask again in six months.

## Option 1 of 5: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in weapon miniturization, we must decide between three design philosophies. Light Weapons: Miniaturization of the components and increased power through the systems of light weapons will cause a marked increase in damage for light weapons. Medium Weapons: Miniaturization of the components and increased power through the systems of medium weapons will cause a marked increase in damage for medium weapons. Heavy Weapons: Miniaturization of the components and increased power through the systems of heavy weapons will cause a marked increase in damage for heavy weapons.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 5: Light Weapons Specialization

Button text key: `STH_technology.1031.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Light Weapons Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 3 of 5: Medium Weapons Specialization

Button text key: `STH_technology.1031.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Medium Weapons Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 4 of 5: Heavy Weapons Specialization

Button text key: `STH_technology.1031.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Heavy Weapons Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 5 of 5: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1031](https://www.stnewhorizons.org/ai/events/STH_technology.1031.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Warp-Age Weapon Miniaturization](https://www.stnewhorizons.org/ai/events/STH_technology.1031.md) (`STH_technology.1031`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (2)

Events that fire this event:

- [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) - via its own effects (not a specific option)
- [Warp-Age Weapon Miniaturization](https://www.stnewhorizons.org/ai/events/STH_technology.1031.md) (`STH_technology.1031`) - via option 5 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Warp-Age Weapon Miniaturization](https://www.stnewhorizons.org/ai/events/STH_technology.1031.md) (`STH_technology.1031`) - from option 5

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md)
- depth 1: [Warp-Age Weapon Miniaturization](https://www.stnewhorizons.org/ai/events/STH_technology.1031.md) (`STH_technology.1031`) <- **this event**

## Flags set by this event

`tech_weapon_slot_size_spec_decision`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
