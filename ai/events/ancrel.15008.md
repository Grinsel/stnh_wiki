# Bush Party

- **Type:** Event
- **ID:** `ancrel.15008`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.15008](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.15008)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Bush Party (text key `ancrel.15008.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_alien_cavemen` ([image](https://www.stnewhorizons.org/pictures/alien_cavemen.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Hard times for the science team on \[From.Planet.GetName\]. Progress through the jungle ground to a near halt with the unexpected discovery of a river valley winding beneath the trees. The raging waters are stuttered with sharp rocks, and have proven impassable along the team's chosen course. The resulting detour has had surprising consequences: the arrival of a gregarious troop of local simians. These slope-browed creatures have delighted in entertaining the expedition, arriving each night laden with an extremely potent variety of fermented berry. Although morale is higher than ever, progress continues to slow, and the project lead reports an alarming lack of initiative among the team.

**Condition** (this text is used if):

- **Owner Species:**
  - Is Robotic: **no**
  - Is Lithoid: **no**

## Description variant 2 of 2

Hard times for the science team on \[From.Planet.GetName\]. Progress through the jungle ground to a near halt with the unexpected discovery of a river valley winding beneath the trees. The raging waters are stuttered with sharp rocks, and have proven impassable along the team's chosen course. The resulting detour has had surprising consequences: the arrival of a gregarious troop of local simians. These slope-browed creatures have delighted in entertaining the expedition, arriving each night laden with an extremely potent variety of fermented berry. Despite our inability to digest their gift, the team has nevertheless taken to the troop, indulging the creatures' antics at the expense of the mission.

**Condition** (this text is used if):

- **Owner Species:**
  - Is Robotic: **yes**
  - Is Lithoid: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Get back to work.

## Option 1 of 1: Get back to work.

Button text key: `ancrel.15008.a`

### Effects

- **The leader:**
  - +100 Add Experience
- **The source's source:**
  - -1 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
