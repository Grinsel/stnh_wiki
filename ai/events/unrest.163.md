# Slave Labor Discontinued

- **Type:** Event
- **ID:** `unrest.163`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.163](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.163)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** Slave Labor Discontinued (text key `unrest.163.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_announcement` ([image](https://www.stnewhorizons.org/pictures/announcement.webp))
- **Source file:** `unrest_events.txt`

## Description

Thanks to the discontinued use of slave labor on \[revolt_planet.Planet.GetName\], unrest is beginning to die down. Maybe now life can return to normal.

## Trigger Conditions

The event can only fire if:

- Has Situation Flag: Slave Revolt
- **Target:**
  - **Count Owned Pop Amount:**
    - `count = 0`
    - **Where:**
      - Is enslaved
      - Is sapient
      - Pop Has Happiness: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target:**
  - Remember this as target *"revolt_planet"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- Cleanup Separatism Situation: **yes**
- Destroy Situation: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
