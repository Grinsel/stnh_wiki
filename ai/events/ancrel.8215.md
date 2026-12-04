# System Lockout

- **Type:** Event
- **ID:** `ancrel.8215`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8215](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8215)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** System Lockout (text key `ancrel.8215.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_synth_sabotage` ([image](https://www.stnewhorizons.org/pictures/synth_sabotage.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

As they were poking through the station's electronics, one of our \[Owner.GetArchaeologistPlural\] accidentally triggered some still-functional security measures left by its creators. As a result, our team were locked out from the station's systems for a considerable time before the right countermeasures could be deployed.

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
