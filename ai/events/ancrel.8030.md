# Sentinel Droids

- **Type:** Event
- **ID:** `ancrel.8030`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8030](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8030)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Sentinel Droids (text key `ancrel.8030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_guardians` ([image](https://www.stnewhorizons.org/pictures/guardians.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

The excavations carried out by our \[Root.Owner.GetArchaeologistPlural\] on \[From.Planet.GetName\] have somehow activated several ancient sentinel droids.

The hostile robots made short work of \[dead_scientist.GetName\] before they could be permanently deactivated with weapons fire.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**
- **The leader:**
  - Remember this as target *"dead_scientist"*
  - Exile leader as: dead_scientist

## Options (1)

1. A significant setback.

## Option 1 of 1: A significant setback.

Button text key: `site_setback`

### Effects

- **The source's source:**
  - -2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**
- **Target "dead scientist":**
  - **Kill leader:**
    - Show Notification: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
