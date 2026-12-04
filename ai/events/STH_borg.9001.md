# \[From.GetName\] Bombarded

- **Type:** Event
- **ID:** `STH_borg.9001`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9001](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** \[From.GetName\] Bombarded (text key `STH_borg.9001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgExplosion` ([image](https://www.stnewhorizons.org/pictures/borg_explosion.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Our forces report that they have concluded the orbital bombardment of \[From.GetName\]. All active Borg drones have been deactivated and the Borg structure appears powerless and in ruin. We now have to make a decision on what to do with the structure. The safest option is to destroy what remains of the facility and lay to rest the drones that were once individuals, however our scientists are eager to get their hands on the technology which would greatly boost our own.

## Options (3)

1. Leave the structure in ruins.
2. Reduce the structure to space dust.
3. Allow our scientist to investigate.

## Option 1 of 3: Leave the structure in ruins.

Button text key: `STH_borg.9001.a`

### Effects

- Small Fixed Influence Reward: **yes**

## Option 2 of 3: Reduce the structure to space dust.

Button text key: `STH_borg.9001.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 500

### Effects

- Large Fixed Energy Cost: **yes**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Borg Destroyed Complex
    - *@root = true*
  - Change Pc: Borg Complex Remains

## Option 3 of 3: Allow our scientist to investigate.

Button text key: `STH_borg.9001.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 100

### Effects

- Medium Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Investigate Borg Station Remains
  - Location: Event Target:Borg Destroyed Complex

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
