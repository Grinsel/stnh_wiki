# Starfleet Aids us in Battle

- **Type:** Event
- **ID:** `STH_klingon_story.3021`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3021](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Starfleet Aids us in Battle (text key `STH_klingon_story.3021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Chancellor, I am pleased to report that a combined force from our military and Starfleet has defeated the attackers threatening our colony. The honoured dead have been avenged and Starfleet did us a good service by fighting well and allowing us to bring our forces in to finish the battle.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Has Total Skill: more than 1
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"moghLeader"* is set
  - Remember this as target *"klingon_narendra_leader"*

## Options (2)

1. Their help was valuable.
2. They do not deserve too much praise.

## Option 1 of 2: Their help was valuable.

Button text key: `STH_klingon_story.3021.a`

### Effects

- Set country flag *"narendra_3_kdf_defeated_roms"*
- Apply opinion modifier *"opinion_small_boost"* towards Target "united federation of planets"
- **Add Trust:**
  - `amount = 25`
  - Who: Event Target:United Federation Of Planets
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"narendra_3_ufp_ok_1"*
    - Trigger event [STH_klingon_story.3023](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3023.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Incoming Message from Qo'noS](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3023.md) (`STH_klingon_story.3023`)

### Flags set

`narendra_3_kdf_defeated_roms`, `narendra_3_ufp_ok_1`

## Option 2 of 2: They do not deserve too much praise.

Button text key: `STH_klingon_story.3021.b`

### Effects

- Set country flag *"narendra_3_kdf_defeated_roms"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"narendra_3_ufp_ok_2"*
    - Trigger event [STH_klingon_story.3023](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3023.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Incoming Message from Qo'noS](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3023.md) (`STH_klingon_story.3023`)

### Flags set

`narendra_3_kdf_defeated_roms`, `narendra_3_ufp_ok_2`

## Triggered By (1)

Events that fire this event:

- [Attacking Force Defeated](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3020.md) (`STH_klingon_story.3020`) - via option 1 "A fine victory."

## Triggers (1)

Events this event fires:

- [Incoming Message from Qo'noS](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3023.md) (`STH_klingon_story.3023`) - from option 1, option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Attacking Force Defeated](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3020.md) (`STH_klingon_story.3020`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Attacking Force Defeated](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3020.md) (`STH_klingon_story.3020`)
- depth 1: [Starfleet Aids us in Battle](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3021.md) (`STH_klingon_story.3021`) <- **this event**
- depth 1: [Starfleet defeats our ships](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3022.md) (`STH_klingon_story.3022`)
- depth 2: [Incoming Message from Qo'noS](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3023.md) (`STH_klingon_story.3023`)

## Flags set by this event

`narendra_3_kdf_defeated_roms`, `narendra_3_ufp_ok_1`, `narendra_3_ufp_ok_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
