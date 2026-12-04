# Weapons Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1002`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1002](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Weapons Technology Breakthrough (text key `STH_technology.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\], and I've been leading a team researching advanced weapons technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Warp-Age Weaponry Design Breakthrough
- **Not:** Country flag *"tech_specialization_weapon_decision"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**
- Set country flag *"tech_specialization_weapon_decision"*

## Options (4)

1. Can you provide more information?
2. Beam Specialisation
3. Cannon Specialisation
4. Warhead Specialisation

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1002.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in weapons technology, we must decide between three technological paths. Energy Beam Weapons: Selecting this option means we will be focusing on our main energy beam weapons. Beam Weapons are powerful, if slow to fire, and tend to be effective at mid-range distances. They are accurate, but most ships do not carry many of them. Energy Cannon Weapons: Selecting this option means we will be focusing on our main energy cannon weapons. Cannon weapons are rapid-firing and tend to be effective at close-range distances. Warheads: Selecting this option means we focus more on explosive weapons, their yield, range, and tracking system. Torpedoes can be some of the deadliest weapons in the universe, but they do tend to perform poorly against shields.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Beam Specialisation

Button text key: `STH_technology.1002.a`

### Requires

The option can only be picked if:

- Beam Users This option is only available to empires which typically utilise beam weapons.Use Weapon Beam: **yes**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Beam Weapons Superiority
    - Message: **no**

## Option 3 of 4: Cannon Specialisation

Button text key: `STH_technology.1002.b`

### Requires

The option can only be picked if:

- Cannon Users This option is only available to empires which typically utilise cannon weapons.Use Weapon Cannon: **yes**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Cannon Weapons Superiority
    - Message: **no**

## Option 4 of 4: Warhead Specialisation

Button text key: `STH_technology.1002.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Explosive Weapons Superiority
    - Message: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (1)

Events that fire this event:

- [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md)
- depth 1: [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1002.md) (`STH_technology.1002`) <- **this event**

## Flags set by this event

`tech_specialization_weapon_decision`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
