# Lost Expedition

- **Type:** Event
- **ID:** `ancrel.8050`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8050](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8050)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Lost Expedition (text key `ancrel.8050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_hidden_door` ([image](https://www.stnewhorizons.org/pictures/hidden_door.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

Your \[Root.Owner.GetArchaeologistPlural\] have stumbled upon an ill-fated previous expedition on \[From.Planet.GetName\] that perished long ago. Several minor artifacts were recovered from their desiccated remains.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- **The owner:**
  - Medium Artifact Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
