# Warp-Age Weapon R&D

- **Type:** Event
- **ID:** `STH_technology.1032`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1032](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1032)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Warp-Age Weapon R&D (text key `STH_technology.1032.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\], and I've been leading a team researching the modification of weapon systems to offer unique effects. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue which could change the unique ways our weapons operate.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Warp-Age Weapon Research and Design
- **Not:** Country flag *"tech_weapon_mod_spec_decision"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**
- Set country flag *"tech_weapon_mod_spec_decision"*

## Options (6)

1. Can you provide more information?
2. Anti-Armour Specialization
3. Anti-Shield Specialization
4. Long Range Torpedo Specialization
5. Anti-Hull Specialization
6. Point Defence Specialization

## Option 1 of 6: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in phase interlock technology, we must decide between numerous design philosophies for our warp-age weaponry. Anti-Armour: Weapons will be adjusted in order to destroy enemy armour more effectively. Anti-Shield: Weapons will be adjusted in order to strip enemy shielding more effectively. Long Range Torpedo Artillery: Warheads of long range torpedoes will be improved. Anti-Hull: Weapons will be adjusted in order to breach enemy hulls more effectively. Point Defence: Weapons will be adjusted in order to destroy incoming fighters and projectiles more effectively.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 6: Anti-Armour Specialization

Button text key: `STH_technology.1032.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Anti-Armour Weapons Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 3 of 6: Anti-Shield Specialization

Button text key: `STH_technology.1032.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Anti-Shield Weapons Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 4 of 6: Long Range Torpedo Specialization

Button text key: `STH_technology.1032.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Artillery Weapons Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 5 of 6: Anti-Hull Specialization

Button text key: `STH_technology.1032.d`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Anti-Hull Weapons Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 6 of 6: Point Defence Specialization

Button text key: `STH_technology.1032.e`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Point Defense Weapons Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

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
- depth 1: [Warp-Age Weapon R&D](https://www.stnewhorizons.org/ai/events/STH_technology.1032.md) (`STH_technology.1032`) <- **this event**

## Flags set by this event

`tech_weapon_mod_spec_decision`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
