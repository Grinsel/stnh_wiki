# Unrest: Severe Terror

- **Type:** Event
- **ID:** `unrest.105`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.105](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.105)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** Unrest: Severe Terror (text key `unrest.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root.target`
- **Picture:** `GFX_evt_night_raid` ([image](https://www.stnewhorizons.org/pictures/night_raid.webp))
- **Source file:** `unrest_events.txt`

## Description

A major incident has occurred on the badly-troubled colony of \[Root.Target.GetName\]. While state-critical facilities remain unscathed, extensive property damage and significant loss of life as a result of coordinated terrorist attacks have shaken the colony to its core.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Has Situation Flag: Random Event Happened
  - Has Situation Flag: Slave Revolt
- **The owner:**
  - Is a normal country
  - **Not:** Has **Gestalt Consciousness** ethic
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
- **Target:**
  - Apply modifier **"Terror Victims (Severe)"** for 3600 days
  - Set planet flag *"recent_unrest_event"* (360 days)

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

## Flags set by this event

`recent_unrest_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
