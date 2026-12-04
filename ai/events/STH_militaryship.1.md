# Crime at an all time high

- **Type:** Event
- **ID:** `STH_militaryship.1`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.1](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Crime at an all time high (text key `STH_militaryship.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_earthEmbassyBomb2` ([image](https://www.stnewhorizons.org/pictures/earthEmbassyBomb2.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

\[Root.GetRulerName\], the recent crime wave on planet \[selected_crime_planet.GetName\] has gotten out of hand and the law abiding people on the planet demand action to help reduce crime on the planet. Our advisers have suggested two options, we can task the captain and crew of one of our finest ships to intervene. Alternatively the army has offered to to get involved as a matter of pride, they are willing to help fund the mission, but sending in troops could alienate the population.

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - **Not:** Has Carrier Flag: Criminal Underworld Ship Sent
    - Is Controlled By: Root.Owner
    - Has Orbital Bombardment: **no**
    - Crime: more than 50
    - Has active modifier **Criminal Underworld**
    - Is not occupied
  - Remember this as target *"selected_crime_planet"*
  - Set Carrier Flag: Selected Crime Planet

## Options (5)

1. Send our Flagship.
2. Send a Ship.
3. Send in the army.
4. They will get no aid...
5. A waste of resources.

## Option 1 of 5: Send our Flagship.

Button text key: `STH_militaryship.1.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned fleet where:**
    - Fleet flag *"flag_ship"* is set
  - **For any owned leader where:**
    - Leader flag *"sthero"* is set OR Is Heroic Leader:

### Effects

- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Selected Crime Planet
  - Set Carrier Flag: Criminal Underworld Ship Sent
- **Enable special project:**
  - Name: Flagship tackling crime
  - Location: Event Target:Selected Crime Planet
- **Enable special project:**
  - Name: Flagship tackling crime
  - Location: Event Target:Selected Crime Planet
- **Enable special project:**
  - Name: Flagship tackling crime
  - Location: Event Target:Selected Crime Planet

## Option 2 of 5: Send a Ship.

Button text key: `STH_militaryship.1.b`

### Effects

- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Selected Crime Planet
  - Set Carrier Flag: Criminal Underworld Ship Sent
- **Enable special project:**
  - Name: Ship tackling crime
  - Location: Event Target:Selected Crime Planet

## Option 3 of 5: Send in the army.

Button text key: `STH_militaryship.1.c`

### Effects

- **The owner:**
  - Medium Plus Fixed Energy Reward: **yes**
- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Selected Crime Planet
  - Set Carrier Flag: Criminal Underworld Ship Sent
- **Enable special project:**
  - Name: Military Policing
  - Location: Event Target:Selected Crime Planet

## Option 4 of 5: They will get no aid...

Button text key: `STH_militaryship.20.d`

### Shows if

The option is only shown if:

- Has **Genocidal** ethic OR Has **Authoritarian** ethic OR Has **Xenophobe** ethic OR Has **Militarist** ethic

### Effects

- Gain Unity +100, Influence +50

## Option 5 of 5: A waste of resources.

Button text key: `STH_militaryship.20.e`

### Shows if

The option is only shown if:

- Has **Materialist** ethic OR Has **Fanatic Egalitarian** ethic

### Effects

- Medium Fixed Latinum Reward: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
