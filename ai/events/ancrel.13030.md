# Disturbing Vision

- **Type:** Event
- **ID:** `ancrel.13030`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.13030](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.13030)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Disturbing Vision (text key `ancrel.13030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_zro_3` ([image](https://www.stnewhorizons.org/pictures/zro_3.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

Three nights ago, chief archaeologist \[From.Leader.GetName\] reported having a disturbing vision and has been shut away in their quarters until now. They believed the source to be whatever is down here with us...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (2)

1. Ominous.
2. Ominous.

## Option 1 of 2: Ominous.

Button text key: `ancrel.13030.a`

### Shows if

The option is only shown if:

- **The leader:**
  - Has trait **Substance Abuser**

### Effects

- **The source's source:**
  - -2 Add Stage Clues
- **The leader:**
  - Lose trait: **Substance Abuser**

## Option 2 of 2: Ominous.

Button text key: `ancrel.13030.a`

### Shows if

The option is only shown if:

- **The leader:**
  - **Not:** Has trait **Substance Abuser**

### Effects

- **The source's source:**
  - -2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
