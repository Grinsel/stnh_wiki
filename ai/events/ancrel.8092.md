# Hostile Wildlife

- **Type:** Event
- **ID:** `ancrel.8092`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8092](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8092)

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

Fortunately, the animals were hibernating and they were not disturbed by the passage of our \[Root.Owner.GetArchaeologistPlural\]. The project is rapidly moving ahead.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. That was close.

## Option 1 of 1: That was close.

Button text key: `site_success`

### Effects

- **The source's source:**
  - +3 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
