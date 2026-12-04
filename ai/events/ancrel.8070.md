# Equipment Malfunction

- **Type:** Event
- **ID:** `ancrel.8070`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8070](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8070)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Equipment Malfunction (text key `ancrel.8070.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_archaeologists_escaping` ([image](https://www.stnewhorizons.org/pictures/archaeologists_escaping.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

The archaeological expedition on \[From.Planet.GetName\] has reported delays caused by an unlikely series of equipment malfunctions. Work has been halted momentarily until replacements can be acquired.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (2)

1. Unfortunate.
2. Try kicking it.

## Option 1 of 2: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The source's source:**
  - -3 Add Stage Clues

## Option 2 of 2: Try kicking it.

Button text key: `ancrel.kick_it`

### Shows if

The option is only shown if:

- **The leader:**
  - Has trait **Percussive Maintainer**

### Effects

- **The source's source:**
  - **Randomly choose one of:**
    - **1:**
      - +1 Add Stage Clues
    - **1:**
      - -4 Add Stage Clues

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
