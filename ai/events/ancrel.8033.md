# Sentinel Droids

- **Type:** Event
- **ID:** `ancrel.8033`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8033](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8033)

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

The hostile robots have been contained for now, but there is no way past them. Unless they can be neutralized, an alternate route will have to be found.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (2)

1. Neutralize those droids.
2. They will have to go around.

## Option 1 of 2: Neutralize those droids.

Button text key: `ancrel.8033.a`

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
