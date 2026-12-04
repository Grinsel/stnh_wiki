# Unstable Ruins

- **Type:** Event
- **ID:** `ancrel.8103`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8103](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8103)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Unstable Ruins (text key `ancrel.8100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_collapsing_roof` ([image](https://www.stnewhorizons.org/pictures/collapsing_roof.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

Our \[Root.Owner.GetArchaeologistPlural\] working on \[From.Planet.GetName\] have reached a highly unstable section of the ruins.

Supports will have to be carefully added to the floors and ceilings before we can proceed. It will be difficult work, but finding an alternate route would delay the project.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (2)

1. Safety first. Stabilize those ruins.
2. They will have to go around.

## Option 1 of 2: Safety first. Stabilize those ruins.

Button text key: `ancrel.8103.a`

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

Button text key: `ancrel.8103.b`

### Effects

- **The source's source:**
  - -2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
