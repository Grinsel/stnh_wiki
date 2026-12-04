# Hostile Wildlife

- **Type:** Event
- **ID:** `ancrel.8093`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8093](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8093)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Hostile Wildlife (text key `ancrel.8090.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_animal_wildlife` ([image](https://www.stnewhorizons.org/pictures/animal_wildlife.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

A group of large predators indigenous to \[From.Planet.GetName\] were recently discovered to have made a lair in the ruins being excavated.

Dealing with these vicious animals will not be easy, but they are blocking the only route forwards. Our \[Root.Owner.GetArchaeologistPlural\] can look for an alternate path, but it will take time.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (2)

1. Remove the animals.
2. They will have to go around.

## Option 1 of 2: Remove the animals.

Button text key: `ancrel.8093.a`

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

Button text key: `ancrel.8093.b`

### Effects

- **The source's source:**
  - -2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
