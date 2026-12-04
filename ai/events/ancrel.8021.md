# Rampaging Crusher-Droid

- **Type:** Event
- **ID:** `ancrel.8021`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8021](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8021)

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

\[Root.GetLeaderName\] managed to flee its rampage, but several other \[Root.Owner.GetArchaeologistPlural\] were not so lucky.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. This will cause delays.

## Option 1 of 1: This will cause delays.

Button text key: `site_delay`

### Effects

- **The source's source:**
  - -1 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
