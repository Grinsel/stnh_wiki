# Bickering Archaeologists

- **Type:** Event
- **ID:** `ancrel.8055`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8055](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8055)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Bickering Archaeologists (text key `ancrel.8055.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_archaeology_camp` ([image](https://www.stnewhorizons.org/pictures/archaeology_camp.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

Tempers are running high at the archaeology site on \[From.Planet.GetName\], and several \[Root.Owner.GetArchaeologistPlural\] are openly disagreeing with \[Root.GetLeaderName\] about how best to proceed. Progress at the site has been slowed to a crawl.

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
