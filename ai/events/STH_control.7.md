# Trouble at Research Base

- **Type:** Event
- **ID:** `STH_control.7`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.7](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** Trouble at Research Base (text key `STH_control.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:ai_crisis_research_target_2`
- **Picture:** `sth_GFX_evt_control` ([image](https://www.stnewhorizons.org/pictures/control.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

One of our research stations that is focusing on the application of AI in our threat detection protocols has fallen silent.

This base is manned by crew from our undercover operations group known as 'Section 31' and is potentially a target from other powers in the sector looking to gain access to our top secret research.

Provide whatever assistance is required.

**Condition** (this text is used if):

- **Target "ai crisis research target 2":**
  - Has Research Station: **yes**

## Description variant 2 of 2

One of our secret military installations, focusing on the application of AI in our threat detection protocols, has fallen silent.This base is manned by crew from our undercover operations group known as 'Section 31' and is potentially a target from other powers in the sector looking to gain access to our top secret research.

Provide whatever assistance is required.

**Condition** (this text is used if):

- **Target "ai crisis research target 2":**
  - Has Research Station: **no**

## Options (1)

1. Dispatch a ship.

## Option 1 of 1: Dispatch a ship.

Button text key: `STH_control.7.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Enable special project:**
  - Name: Strange readings at Research Station
  - Location: Event Target:Ai Crisis Research Target 2
  - Owner: Root
- **If the following is true:**
  - **For any owned leader where:**
    - Leader Class: Legendary Leader
- **Then do:**
  - **Enable special project:**
    - Name: Strange readings at Research Station
    - Location: Event Target:Ai Crisis Research Target 1
    - Owner: Root

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
