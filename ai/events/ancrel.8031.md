# Sentinel Droids

- **Type:** Event
- **ID:** `ancrel.8031`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8031](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8031)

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

The hostile robots managed to kill several \[Root.Owner.GetArchaeologistPlural\] before they could be stopped by \[Root.GetLeaderName\].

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
