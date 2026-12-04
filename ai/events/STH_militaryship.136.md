# False Alarm

- **Type:** Event
- **ID:** `STH_militaryship.136`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.136](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.136)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** False Alarm (text key `STH_militaryship.136.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

It appears the distress call was sent in error, either raised from faulty equipment or by a careless operations officer. Thankfully the research and station were never under any risk and can carry on operating normally.

## Options (4)

1. Understood.
2. Punish whomever was responsible.
3. Execute the station commander for wasting our time.
4. Extract more information from the head researcher.

## Option 1 of 4: Understood.

Button text key: `sth_understood`

### Effects

- Medium Fixed Influence Reward: **yes**

## Option 2 of 4: Punish whomever was responsible.

Button text key: `STH_militaryship.136.a`

### Shows if

The option is only shown if:

- Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Militarist** ethic OR Has **Fanatic Militarist** ethic

### Effects

- Colossal Fixed Influence Reward: **yes**

## Option 3 of 4: Execute the station commander for wasting our time.

Button text key: `STH_militaryship.136.b`

### Shows if

The option is only shown if:

- Has civic **The Strongest Survives**

### Effects

- Epic Fixed Influence Reward: **yes**

## Option 4 of 4: Extract more information from the head researcher.

Button text key: `STH_militaryship.136.c`

### Shows if

The option is only shown if:

- Has origin **Intrigue**
- Has origin **Order**

### Effects

- Gain Influence +1000, Unity +50, Engineering Research +40

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
