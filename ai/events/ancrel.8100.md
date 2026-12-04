# Unstable Ruins

- **Type:** Event
- **ID:** `ancrel.8100`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8100](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8100)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Unstable Ruins (text key `ancrel.8100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_collapsing_roof` ([image](https://www.stnewhorizons.org/pictures/collapsing_roof.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

Our \[Root.Owner.GetArchaeologistPlural\] working on \[From.Planet.GetName\] have reached a highly unstable section of the ruins.

Unfortunately, an entire ceiling collapsed on several \[Root.Owner.GetArchaeologistPlural\], killing them instantly. \[dead_scientist.GetName\] was among them.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**
- **The leader:**
  - Remember this as target *"dead_scientist"*
  - Exile leader as: dead_scientist

## Options (1)

1. A significant setback.

## Option 1 of 1: A significant setback.

Button text key: `site_setback`

### Effects

- **The source's source:**
  - -2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**
- **Target "dead scientist":**
  - **Kill leader:**
    - Show Notification: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
