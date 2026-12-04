# Celebration of a Local Hero

- **Type:** Event
- **ID:** `STH_klingon_story.3001`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3001](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Celebration of a Local Hero (text key `STH_klingon_story.3001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_ship` ([image](https://www.stnewhorizons.org/pictures/klingon.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

It comes a time that the Empire must celebrate the role that our warriors play in furthering the Empires interests, and a warrior from the Great House of Mogh has demonstrated his valor in a number of border skirmishes along our border with the Romulans.

The planet \[narendra_planet.GetName\] will host a number of celebrations in our hnour of our glorious warriors.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned planet where:**
    - **The planet:**
      - Has Carrier Flag: Narendra 3
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Narendra 3
    - **The planet:**
      - Set Carrier Flag: Narendra Planet
    - Remember this globally as target *"narendra_planet"*
- **Otherwise:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
      - Is a colony
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 1000`
        - **The planet:**
          - Has Carrier Flag: Narendra 3
    - **The planet:**
      - Set Carrier Flag: Narendra Planet
    - Remember this globally as target *"narendra_planet"*

## Options (2)

1. Let the celebrations begin.
2. Warriors do not need parties.

## Option 1 of 2: Let the celebrations begin.

Button text key: `STH_klingon_story.3001.a`

### Effects

- **Create a new leader:**
  - Class: Official
  - Species: Event Target:KlingonSpecies
  - Name: Mogh
  - Gender: Male
  - +31 Set Age
  - +4 Skill
  - **Traits:**
    - Trait: Righteous
    - Trait: Army Veteran
    - Trait: House of Mogh
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"leader_klingon_house_mogh"*
    - Set leader flag *"moghLeader"*
    - Change Leader Portrait: CharWorfKDF
    - Hero Recruit Message: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Narendra Planet
  - Apply modifier **"Planetary Celebration"** for 180 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_klingon_story.3002](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) after 30 days (random delay up to 5 days)

### Triggers events

- [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`)

### Flags set

`leader_klingon_house_mogh`, `moghLeader`

## Option 2 of 2: Warriors do not need parties.

Button text key: `STH_klingon_story.3001.b`

### Effects

- Set country flag *"narendra_3_kdf_accepted"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Flags set

`narendra_3_kdf_accepted`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md)
- depth 5: [Celebration of a Local Hero](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) (`STH_klingon_story.3001`) <- **this event**

## Flags set by this event

`leader_klingon_house_mogh`, `moghLeader`, `narendra_3_kdf_accepted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
