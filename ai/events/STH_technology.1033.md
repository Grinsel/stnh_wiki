# Phase Interlock Specialization

- **Type:** Event
- **ID:** `STH_technology.1033`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1033](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1033)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Phase Interlock Specialization (text key `STH_technology.1030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `borg_room` ([image](https://www.stnewhorizons.org/pictures/borg_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

Opening transwarp communication protocol with Main Administrative Node...

Report from data archive S-57, located in sector C-22...

Title: Assimilated Technologies

Main Node. Accumulation of data resources in local archive has reached a key potential in the field of Phase Interlocks. Local network reports a 99.5% possibility of adapting this development for greater use in the Collective. However, resources are insufficient to pursue all avenues of development. Input is required in order to divest said resources. Comply.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**

## Options (4)

1. Improved Shield Damage
2. Improved Hull Damage
3. Improved Armour Damage
4. Ask again in six months.

## Option 1 of 4: Improved Shield Damage

Button text key: `STH_technology.1030.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Shield Damage Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 2 of 4: Improved Hull Damage

Button text key: `STH_technology.1030.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Hull Damage Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 3 of 4: Improved Armour Damage

Button text key: `STH_technology.1030.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Armor Damage Specialisation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1033](https://www.stnewhorizons.org/ai/events/STH_technology.1033.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Phase Interlock Specialization](https://www.stnewhorizons.org/ai/events/STH_technology.1033.md) (`STH_technology.1033`)

## Triggered By (1)

Events that fire this event:

- [Phase Interlock Specialization](https://www.stnewhorizons.org/ai/events/STH_technology.1033.md) (`STH_technology.1033`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Phase Interlock Specialization](https://www.stnewhorizons.org/ai/events/STH_technology.1033.md) (`STH_technology.1033`) - from option 4

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
