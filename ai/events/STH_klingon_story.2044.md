# Worf, New Hero graduates

- **Type:** Event
- **ID:** `STH_klingon_story.2044`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2044](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2044)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Worf, New Hero graduates (text key `STH_klingon_story.2044.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_ship` ([image](https://www.stnewhorizons.org/pictures/klingon.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

\[rescueCountry.GetTitle\] \[rescueCountry.GetLeaderName\] after completing his training and proving himself multiples times, the new Klingon officer is ready to join our ranks as a heroic admiral. This is a glorious day for the empire as the son of Mogh joins the battle.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_klingon_story.2044 - Worf Choice"*
- Set country flag *"Worf_Leader_Recruited"*

## Options (1)

1. Welcome Worf.

## Option 1 of 1: Welcome Worf.

Button text key: `STH_klingon_story.2044.a`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:KlingonSpecies
  - Name: Worf
  - Gender: Male
  - +25 Set Age
  - +2 Skill
  - Background Ethic: Militarist
  - Custom Description: Worf son of Mogh, of the Klingon House of Martok, of the Human family Rozhenko; mate to K'Ehleyr, father to Alexander Rozhenko, and husband to Jadzia Dax; Starfleet officer and soldier of the Empire; bane of the House of Duras; slayer of Gowron.
  - Custom Catch Phrase: Today is a good day to die.
  - Background Planet: Event Target:QunosPlanet
  - **Traits:**
    - Trait: Security Chief
    - Trait: Expertise: Military Theory
    - Trait: Hero
    - Trait: House of Mogh
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"leader_klingon_house_mogh"*
    - Set leader flag *"worfLeader"*
    - Set leader flag *"sthero1"*
    - Change Leader Portrait: CharWorfKDF
    - Hero Recruit Message: **yes**

### Flags set

`leader_klingon_house_mogh`, `sthero1`, `worfLeader`

## Triggered By (1)

Events that fire this event:

- [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2042.md) (`STH_klingon_story.2042`) - via option 1 "Sponsor the application."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Khitomer: Aid delivered successfully](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2019.md) (`STH_klingon_story.2019`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer: Aid delivered successfully](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2019.md) (`STH_klingon_story.2019`)
- depth 1: [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2041.md) (`STH_klingon_story.2041`)
- depth 1: [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2042.md) (`STH_klingon_story.2042`)
- depth 2: [Worf, New Hero graduates](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2043.md) (`STH_klingon_story.2043`)
- depth 2: [Worf, New Hero graduates](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2044.md) (`STH_klingon_story.2044`) <- **this event**

## Flags set by this event

`leader_klingon_house_mogh`, `sthero1`, `Worf_Leader_Recruited`, `worfLeader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
