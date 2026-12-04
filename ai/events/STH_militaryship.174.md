# Distress call received

- **Type:** Event
- **ID:** `STH_militaryship.174`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.174](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.174)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Distress call received (text key `STH_militaryship.174.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_Augments1` ([image](https://www.stnewhorizons.org/pictures/augments1.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

It was immediately clear on investigating our damaged ship that this was work of dastardly pirates operating clandestinely within our borders. It is certain that our arrived caused the pirates to flee, but thanks to the quick work by the crew on our crippled ship they were able to scan the Ion trail left behind and determine the destination the pirates fled to. We must dispatch a fleet to that location to put an end to this threat.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"ship_in_distress"* is set
  - Set Disabled: **no**
  - **The fleet:**
    - Set Event Locked: **no**
  - Remove ship flag *"ship_in_distress"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not a colony
    - Planet class is **Class D (Asteroid)**
  - Remember this as target *"pirate_hideout_1"*
  - **The planet:**
    - Set Carrier Flag: Pirate Hideout 1

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Enable special project:**
  - Name: Investigate last known location of pirates
  - Location: Event Target:Pirate Hideout 1
  - Owner: Root

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
