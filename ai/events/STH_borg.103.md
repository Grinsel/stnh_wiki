# \[from.GetName\] Assimilation

- **Type:** Event
- **ID:** `STH_borg.103`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.103](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** \[from.GetName\] Assimilation (text key `STH_borg.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgAssimilation1` ([image](https://www.stnewhorizons.org/pictures/borgAssimilation1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

The Collective has assimilated individuals from the \[from.GetName\] species, designated \[from.GetBorgSpecies\], for the first time. Their biological distinctiveness has been added to our own.

## Options (1)

1. Another step closer to perfection.

## Option 1 of 1: Another step closer to perfection.

Button text key: `STH_borg.103.a`

### Effects

- **If the following is true:**
  - Has Active Tradition: Age of the Collective
- **Then do:**
  - Legendary Plus Fixed Unity Reward: **yes**
- **Otherwise:**
  - Epic Plus Fixed Unity Reward: **yes**
- **If the following is true:**
  - Has Active Tradition: Mass Problem-Solving
- **Then do:**
  - Massive Research Bundle: **yes**
- **Otherwise:**
  - Huge Research Bundle: **yes**
- **Add Victory Score:**
  - Source: Assimilated Distinctiveness: $VALUE|\*0$
  - +100 Score
- ***Behind the scenes:***
  - Set variable *"assimilatedSpeciesCount"* = 1

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
