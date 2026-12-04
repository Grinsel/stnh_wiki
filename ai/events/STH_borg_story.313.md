# Borg Tactical Update

- **Type:** Event
- **ID:** `STH_borg_story.313`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.313](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.313)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Borg Tactical Update (text key `STH_borg_story.313.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgAssimilation1` ([image](https://www.stnewhorizons.org/pictures/borgAssimilation1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Tactical Asset 1000709 reports the discovery of a small vessel in proximity, the tactical threat is negligible, 3 biological lifeforms detected, technology level is inferior, preparing assimilation protocols.

## Options (2)

1. Add their Biological Distinctiveness to the collective.
2. Eliminate the Vessel.

## Option 1 of 2: Add their Biological Distinctiveness to the collective.

Button text key: `STH_borg_story.313.a`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Name:
  - +3 Skill
  - Species: Event Target:BorgSpecies
  - Randomize Traits: **yes**
  - **Traits:**
    - Trait: Assimilated
  - **Effect:**
    - Set leader flag *"borg_erinhansen"*
    - Set leader flag *"stnh_hero_leader"*
- **Create a new leader:**
  - Class: Commander
  - Name:
  - +3 Skill
  - Species: Event Target:BorgSpecies
  - Randomize Traits: **yes**
  - **Traits:**
    - Trait: Assimilated
  - **Effect:**
    - Set leader flag *"borg_magnushansen"*
    - Set leader flag *"stnh_hero_leader"*
- Apply opinion modifier *"opinion_borg_target"* towards Target "united federation of planets"

### Flags set

`borg_erinhansen`, `borg_magnushansen`, `stnh_hero_leader`

## Option 2 of 2: Eliminate the Vessel.

Button text key: `STH_borg_story.313.b`

### Effects

- Medium Plus Fixed Alloys Reward: **yes**
- Apply opinion modifier *"opinion_borg_target"* towards Target "united federation of planets"

## Triggered By (1)

Events that fire this event:

- [Flight of the Raven](https://www.stnewhorizons.org/ai/events/STH_borg_story.312.md) (`STH_borg_story.312`) - via option 1 "We've lost contact with the Raven."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg_story.314`](https://www.stnewhorizons.org/ai/events/STH_borg_story.314.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg_story.314`](https://www.stnewhorizons.org/ai/events/STH_borg_story.314.md)
- depth 1: [Flight of the Raven](https://www.stnewhorizons.org/ai/events/STH_borg_story.312.md) (`STH_borg_story.312`)
- depth 2: [Borg Tactical Update](https://www.stnewhorizons.org/ai/events/STH_borg_story.313.md) (`STH_borg_story.313`) <- **this event**

## Flags set by this event

`borg_erinhansen`, `borg_magnushansen`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
