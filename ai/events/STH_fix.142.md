# A new ship has been commissioned

- **Type:** Event
- **ID:** `STH_fix.142`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.142](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.142)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** A new ship has been commissioned (text key `STH_hero_ship_design.generic.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defiantAttack` ([image](https://www.stnewhorizons.org/pictures/defiantAttack.webp))
- **Source file:** `STH_fixes.txt`

## Description

Once in a while a ship leaves drydock ready to weave its destiny amongst the stars. Such a ship has now been commissioned and is ready to make history; a new legend has begun...

## Trigger Conditions

The event can only fire if:

- Is an Earth story empire OR Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"terran_empire"* is set
- **Then do:**
  - Spawn Legend Te Defiant: **yes**
- **If the following is true:**
  - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - Spawn Legend Css Defiant: **yes**
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set OR Country flag *"terra_prime"* is set
  - **None of these:**
    - Country flag *"confederacy_of_earth"* is set
    - Country flag *"terran_empire"* is set
- **Then do:**
  - Spawn Legend Defiant: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
