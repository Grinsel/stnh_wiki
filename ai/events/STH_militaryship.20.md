# Planetary Devastation Relief Mission

- **Type:** Event
- **ID:** `STH_militaryship.20`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.20](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Planetary Devastation Relief Mission (text key `STH_militaryship.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

The suffering of the people of \[Root.GetName\] on \[planetDevastationTarget.GetName\] cannot be ignored any longer. We must send a relief mission to aid the planet and help as many of the population as possible.

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The source exists
  - **The source:**
    - Has Carrier Flag: PlanetDevastationTarget
- **Then do:**
  - **The source:**
    - Remember this as target *"planetDevastationTarget"*
- **Otherwise:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: PlanetDevastationTarget
    - Remember this as target *"planetDevastationTarget"*

## Options (7)

1. Send all available help.
2. Send a small amount.
3. We cannot help at this time.
4. Send in a hero engineer.
5. They will get no aid...
6. A waste of resources.
7. Send in an engineer.

## Option 1 of 7: Send all available help.

Button text key: `STH_militaryship.20.a`

### Shows if

The option is only shown if:

- Has Energy Credits: Amount: at least 5000
- Has Minerals: Amount: at least 5000
- Has Cordrazine: Amount: at least 10

### Effects

- Gain Minerals -5000, Energy Credits -5000, Cordrazine -10
- **Enable special project:**
  - Name: Planetary Devastation Relief
  - Location: Event Target:PlanetDevastationTarget

## Option 2 of 7: Send a small amount.

Button text key: `STH_militaryship.20.b`

### Effects

- Gain Minerals -2500, Energy Credits -2500
- **Enable special project:**
  - Name: Planetary Devastation Relief
  - Location: Event Target:PlanetDevastationTarget

## Option 3 of 7: We cannot help at this time.

Button text key: `STH_militaryship.20.c`

### Shows if

The option is only shown if:

- Has Energy Credits: Amount: fewer than 2500
- Has Minerals: Amount: fewer than 2500

### Effects

- **Target "planetDevastationTarget":**
  - Remove Carrier Flag: PlanetDevastationTarget
- Small Fixed Influence Cost: **yes**

## Option 4 of 7: Send in a hero engineer.

Button text key: `STH_militaryship.20.g`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Has trait **Heroic Engineer**

### Effects

- **Enable special project:**
  - Name: Planetary Devastation Relief
  - Location: Event Target:PlanetDevastationTarget

## Option 5 of 7: They will get no aid...

Button text key: `STH_militaryship.20.d`

### Effects

- **Target "planetDevastationTarget":**
  - Remove Carrier Flag: PlanetDevastationTarget
- Gain Influence -100, Unity -10

## Option 6 of 7: A waste of resources.

Button text key: `STH_militaryship.20.e`

### Shows if

The option is only shown if:

- Has **Genocidal** ethic OR Has **Authoritarian** ethic OR Has **Xenophobe** ethic OR Has **Militarist** ethic

### Effects

- **Target "planetDevastationTarget":**
  - Remove Carrier Flag: PlanetDevastationTarget
- Gain Unity +100, Influence +50

## Option 7 of 7: Send in an engineer.

Button text key: `STH_militaryship.20.f`

### Shows if

The option is only shown if:

- Has **Materialist** ethic OR Has **Fanatic Egalitarian** ethic

### Effects

- **Target "planetDevastationTarget":**
  - Remove Carrier Flag: PlanetDevastationTarget
- Medium Fixed Latinum Reward: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
