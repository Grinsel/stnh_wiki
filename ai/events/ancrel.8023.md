# Rampaging Crusher-Droid

- **Type:** Event
- **ID:** `ancrel.8023`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8023](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8023)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Rampaging Crusher-Droid (text key `ancrel.8020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_crusher_droid` ([image](https://www.stnewhorizons.org/pictures/crusher_droid.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

A roving crusher-droid, set up to ambush unwary explorers, was encountered by our \[Root.Owner.GetArchaeologistPlural\] on \[From.Planet.GetName\].

Everyone managed to escape the rampaging robot, but it is now tirelessly patrolling the only way forward. Unless it can be disabled, our \[Root.Owner.GetArchaeologistPlural\] will have to look for another path.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (2)

1. Disable that droid.
2. They will have to go around.

## Option 1 of 2: Disable that droid.

Button text key: `ancrel.8023.a`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 100

### Effects

- **The owner:**
  - Small Fixed Energy Cost: **yes**
- **The source's source:**
  - +3 Add Stage Clues

## Option 2 of 2: They will have to go around.

Button text key: `ancrel.8003.b`

### Effects

- **The source's source:**
  - -2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
