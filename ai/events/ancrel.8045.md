# Hidden Passage

- **Type:** Event
- **ID:** `ancrel.8045`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8045](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8045)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Hidden Passage (text key `ancrel.8045.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_discovered_hidden_door` ([image](https://www.stnewhorizons.org/pictures/discovered_hidden_door.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

\[Root.GetLeaderName\] recently found a hidden passage while excavating the ruins on \[From.Planet.GetName\]! This unexpected discovery has accelerated progress at the dig site.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The source's source:**
  - +3 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
