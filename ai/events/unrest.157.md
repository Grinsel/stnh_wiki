# Unrest: Slave Riots on \[target.GetName\]

- **Type:** Event
- **ID:** `unrest.157`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.157](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.157)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** Unrest: Slave Riots on \[target.GetName\] (text key `unrest.157.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_surrender` ([image](https://www.stnewhorizons.org/pictures/surrender.webp))
- **Source file:** `unrest_events.txt`

## Description

The slaves on \[target.GetName\] are rioting! In a carefully planned assault, radical elements on \[target.GetName\] escaped the local authorities, overwhelming our rapid response teams. The planet has since descended into a state of general disarray as mobs of enraged slaves, many armed with lethal weapons, have taken to the streets vandalizing and attacking all who stand in their way.

## Trigger Conditions

The event can only fire if:

- Has Situation Flag: Slave Revolt
- **None of these:**
  - Has Situation Flag: Slave Riots
  - Current Stage: Brewing Troubles
- **The owner:**
  - Is a normal country
- **Target:**
  - The controller exists
  - **The controller:**
    - Is the same as The root scope -> The owner
  - Planet Stability: fewer than 25
  - **Not:** Has Carrier Flag: Recent Unrest Event
  - Has Orbital Bombardment: **no**
  - No ground combat

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Random Event Happened
- Set Situation Flag: Slave Riots
- **Target:**
  - Set planet flag *"recent_unrest_event"* (360 days)
  - Apply modifier **"Slave Riots"** for 3600 days

## Options (2)

1. They have gone too far.
2. Maybe we need to change our approach.

## Option 1 of 2: They have gone too far.

Button text key: `unrest.157.a`

## Option 2 of 2: Maybe we need to change our approach.

Button text key: `unrest.157.b`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Tooltip info:**
  - **Target:**
    - Apply modifier **"Slave Riots"** for 3600 days

## Flags set by this event

`recent_unrest_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
