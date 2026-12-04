# Waystation Constructed

- **Type:** Event
- **ID:** `arkship.905`
- **Listed in:** [Events > arkship](https://www.stnewhorizons.org/ai/events/groups/arkship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.905](https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.905)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `arkship` (faction: generic, category: misc, 15 events)
- **Title:** Waystation Constructed (text key `arkship.905.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_waystation` ([image](https://www.stnewhorizons.org/pictures/waystation.webp))
- **Source file:** `nomads_arkship_events.txt`

## Description

Our scanners have detected the construction of a waystation in the \[From.GetName\] system, established by a nomadic empire. While such structures are often used to harvest resources, their exact purpose can vary.

This development warrants observation.

## Options (5)

1. Understood.
2. \<\< Organics identified. Communications terminated. \>\>
3. PREY
4. Xeno scum.
5. Burn!

## Option 1 of 5: Understood.

Button text key: `UNDERSTOOD`

## Option 2 of 5: \<\< Organics identified. Communications terminated. \>\>

Button text key: `EXTERMINATE`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Has valid civic: **Determined Exterminator**

## Option 3 of 5: PREY

Button text key: `PREY`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Has valid civic: **Devouring Swarm**

## Option 4 of 5: Xeno scum.

Button text key: `SCUM`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Has valid civic: **Fanatic Purifiers**

## Option 5 of 5: Burn!

Button text key: `BURN`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Has valid civic: **Scorched World Heralds** OR Has valid civic: **Pyromanic Instinct**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
