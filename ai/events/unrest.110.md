# Unrest: Keeping the Peace

- **Type:** Event
- **ID:** `unrest.110`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.110](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.110)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** Unrest: Keeping the Peace (text key `unrest.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root.target`
- **Picture:** `GFX_evt_announcement` ([image](https://www.stnewhorizons.org/pictures/announcement.webp))
- **Source file:** `unrest_events.txt`

## Description

Reports from \[Root.Target.GetName\] suggested that there was an imminent risk that violent rioting would break out. However, thanks to the quick and decisive action of \[Root.Owner.GetAdj\] forces, in partnership with loyalist civilians, this threat has been quelled.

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
  - Planet Stability: at least 10
  - **Not:** Has Carrier Flag: Recent Unrest Event
  - Has Orbital Bombardment: **no**
  - No ground combat

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Random Event Happened
- **Target:**
  - Apply modifier **"Valiant Citizens"** for 3600 days
  - Set planet flag *"recent_unrest_event"* (360 days)

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

## Flags set by this event

`recent_unrest_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
