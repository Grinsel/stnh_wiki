# Unrest: Terror

- **Type:** Event
- **ID:** `unrest.101`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.101](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.101)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** Unrest: Terror (text key `unrest.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root.target`
- **Picture:** `GFX_evt_night_raid` ([image](https://www.stnewhorizons.org/pictures/night_raid.webp))
- **Source file:** `unrest_events.txt`

## Description

After a period of mounting tension, the unrest on \[Root.Target.GetName\] has resulted in terrorist action. While casualties and property damage were minimal, faith in the \[Root.Owner.GetName\]'s ability to protect its citizens has been shaken.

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
  - Apply modifier **"Terror Victims"** for 7200 days
  - Set planet flag *"recent_unrest_event"* (360 days)

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

## Flags set by this event

`recent_unrest_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
