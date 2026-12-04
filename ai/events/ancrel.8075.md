# Without a Trace

- **Type:** Event
- **ID:** `ancrel.8075`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8075](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8075)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Without a Trace (text key `ancrel.8075.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_excavation_team` ([image](https://www.stnewhorizons.org/pictures/excavation_team.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

While excavating the ruins on \[From.Planet.GetName\], \[dead_scientist.GetName\] recently vanished without a trace. An extensive search by the other \[Root.Owner.GetArchaeologistPlural\] turned up nothing. We have to assume the worst.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**
- **The leader:**
  - Remember this as target *"dead_scientist"*
  - Exile leader as: dead_scientist

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**
- **Target "dead scientist":**
  - **Kill leader:**
    - Show Notification: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
