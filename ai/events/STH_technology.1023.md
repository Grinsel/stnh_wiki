# Weapons Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1023`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1023](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1023)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Weapons Technology Breakthrough (text key `STH_technology.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `borg_room` ([image](https://www.stnewhorizons.org/pictures/borg_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

Openning transwarp communication protocol with Main Administrative Node...

Report from data archive S-18, located in sector H-10...

Title: Assimilated Technologies

Main Node. Accumulation of data resources in local archive has reached a key potential in the field of Space-to-space weaponry. Local network reports a 98.7% possibility of adapting this development for greater use in the Collective. However, resources are insufficient to pursue all avenues of development. Input is required in order to divest said resources. Comply.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**

## Options (5)

1. Can you provide more information?
2. Beam Specialisation
3. Cannon Specialisation
4. Warhead Specialisation
5. Ask again in six months.

## Option 1 of 5: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Collective must decide between three technological paths. Energy Beam Weapons: Selecting this option means we will adapt our main energy beam weapons. Beam Weapons are powerful, if slow to fire, and tend to be effective at mid-range distances. They are accurate, but most ships do not carry many of them. Energy Cannon Weapons: Selecting this option means we will adapt our main energy cannon weapons. Cannon Weapons are rapid-firing and tend to be effective at close-range distances. Warheads: Selecting this option means we adapt our explosive weapons, their yield, range, and tracking system. Torpedoes can be some of the deadliest weapons in the universe, but they do tend to perform poorly against shields.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 5: Beam Specialisation

Button text key: `STH_technology.1002.a`

### Requires

The option can only be picked if:

- Beam Users This option is only available to empires which typically utilise beam weapons.Use Weapon Beam: **yes**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Beam Weapons Superiority

## Option 3 of 5: Cannon Specialisation

Button text key: `STH_technology.1002.b`

### Requires

The option can only be picked if:

- Cannon Users This option is only available to empires which typically utilise cannon weapons.Use Weapon Cannon: **yes**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Cannon Weapons Superiority

## Option 4 of 5: Warhead Specialisation

Button text key: `STH_technology.1002.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Explosive Weapons Superiority

## Option 5 of 5: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1023](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) (`STH_technology.1023`)

## Triggered By (2)

Events that fire this event:

- [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md) - via its own effects (not a specific option)
- [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) (`STH_technology.1023`) - via option 5 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) (`STH_technology.1023`) - from option 5

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md)
- depth 1: [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`)
- depth 1: [Anomalous Chronometric Signal](https://www.stnewhorizons.org/ai/events/STH_borg_story.250.md) (`STH_borg_story.250`)
- depth 1: [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1021.md) (`STH_technology.1021`)
- depth 1: [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) (`STH_technology.1022`)
- depth 1: [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) (`STH_technology.1023`) <- **this event**
- depth 2: [`STH_borg.6`](https://www.stnewhorizons.org/ai/events/STH_borg.6.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
