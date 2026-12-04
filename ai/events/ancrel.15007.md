# Lost and Found

- **Type:** Event
- **ID:** `ancrel.15007`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.15007](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.15007)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Lost and Found (text key `ancrel.15007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_alien_cavemen` ([image](https://www.stnewhorizons.org/pictures/alien_cavemen.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

We have received an update from the expedition on \[From.Planet.GetName\]. Navigating the labyrinthine jungle has proven more challenging than initially hoped. As the team struggled to push forward, stymied by unexpected marshes and thick, creeping vines, they were approached by an unusually intelligent simian. Picking its way through the foliage on the back of a tamed ungulate, the creature led the team through the worst of the jungle. It also made sure to point out caches of edible insectoid larvae buried in the roots of the great trees. Given the creature's excited gestures, these must be something of a local delicacy. More importantly, the tip resulted in further evidence of the planet's precursor civilization, as the team quickly unearthed several artifacts from the forest floor.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. That simian is alright!

## Option 1 of 1: That simian is alright!

Button text key: `ancrel.15007.a`

### Effects

- **The leader:**
  - +100 Add Experience
- **The source's source:**
  - +2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
