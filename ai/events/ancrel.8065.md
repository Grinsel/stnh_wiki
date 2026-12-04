# Spreading Illness

- **Type:** Event
- **ID:** `ancrel.8065`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8065](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8065)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Spreading Illness (text key `ancrel.8065.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_emergency_workers` ([image](https://www.stnewhorizons.org/pictures/emergency_workers.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

\[Root.GetLeaderName\] reports that a strange sickness has been spreading among the \[Root.Owner.GetArchaeologistPlural\] on \[From.Planet.GetName\]. The first confirmed cases appeared shortly after a sealed chamber was opened for the first time. With a large part of the team incapacitated, progress has been delayed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The source's source:**
  - -3 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
