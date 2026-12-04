# Worf, New Hero graduates

- **Type:** Event
- **ID:** `STH_klingon_story.2043`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2043](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2043)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Worf, New Hero graduates (text key `STH_klingon_story.2043.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

\[rescueCountry.GetTitle\] \[rescueCountry.GetLeaderName\] after completing his training and proving himself multiples times, the first Klingon officer is ready to join our ranks as a new heroic admiral.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_klingon_story.2043 - Worf Choice"*
- Set country flag *"Worf_Leader_Recruited"*

## Options (2)

1. Heroic Admiral
2. Heroic General

## Option 1 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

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
    - Trait: Resilient
    - Trait: Aggressive
    - Trait: House of Mogh
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"worfLeader"*
    - Set leader flag *"sthero1"*
    - Set leader flag *"leader_klingon_house_mogh"*
    - Change Leader Portrait: CharWorf
    - Hero Recruit Message: **yes**
    - Change Background Job: Chief Tactical Officer
    - **If the following is true:**
      - Is Tng Era: **no**
    - **Then do:**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2340
    - Set leader flag *"leader_klingon_house_mogh"*
    - Change Leader Portrait: CharWorf
    - Hero Recruit Message: **yes**
    - Change Background Job: Chief Tactical Officer
    - **If the following is true:**
      - Is Tng Era: **yes**
    - **Then do:**
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2340

### Flags set

`leader_klingon_house_mogh`, `sthero1`, `worfLeader`

## Option 2 of 2: Heroic General

Button text key: `sth_heroic_general`

### Shows if

The option is only shown if:

- **Not:** Country flag *"united_federation_of_planets"* is set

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
    - Set leader flag *"worfLeader"*
    - Set leader flag *"sthero1"*
    - Change Leader Portrait: CharWorfKDF
    - Hero Recruit Message: **yes**
    - Set leader flag *"leader_klingon_house_mogh"*
    - Change Background Job: Chief Tactical Officer

### Flags set

`leader_klingon_house_mogh`, `sthero1`, `worfLeader`

## Triggered By (1)

Events that fire this event:

- [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2041.md) (`STH_klingon_story.2041`) - via option 1 "Sponsor the application."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Khitomer: Aid delivered successfully](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2019.md) (`STH_klingon_story.2019`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer: Aid delivered successfully](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2019.md) (`STH_klingon_story.2019`)
- depth 1: [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2041.md) (`STH_klingon_story.2041`)
- depth 1: [Potential new recruit](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2042.md) (`STH_klingon_story.2042`)
- depth 2: [Worf, New Hero graduates](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2043.md) (`STH_klingon_story.2043`) <- **this event**
- depth 2: [Worf, New Hero graduates](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2044.md) (`STH_klingon_story.2044`)

## Flags set by this event

`leader_klingon_house_mogh`, `sthero1`, `Worf_Leader_Recruited`, `worfLeader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
