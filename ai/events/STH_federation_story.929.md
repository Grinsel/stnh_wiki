# Reliant Salvageable

- **Type:** Event
- **ID:** `STH_federation_story.929`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.929](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.929)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Reliant Salvageable (text key `STH_federation_story.929.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_reliant` ([image](https://www.stnewhorizons.org/pictures/reliant.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

In the aftermath of the events over the Genesis planet our scouts have been able to find the remains of the USS Reliant. Despite some heavy damage the ship appears to be adrift but salvageable.

Our Corp. of Engineers are requesting permission to restore the ship, but many believe it would be better to decommission given what occurred during the battle.

## Options (2)

1. Salvage the ship.
2. Decommission the ship.

## Option 1 of 2: Salvage the ship.

Button text key: `STH_federation_story.929.a`

### Effects

- Gain Alloys +50, Deuterium +10, Dilithium +5, Minerals +50
- Spawn Legend Reliant: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Pavel Chekov
  - +35 Set Age
  - +4 Skill
  - Gender: Male
  - Randomize Traits: **no**
  - Custom Description: Pavel Chekov, born in Russia, Earth served as a Starfleet officer during the latter half of the 23rd century. First as the navigator and then Security Officer aboar the Enterprise.
  - **Traits:**
    - Trait: Security Chief
    - Trait: Careful
  - **Effect:**
    - Change Background Job: Chief Tactical Officer
    - Set leader flag *"pavel_chekov"*
    - Change Leader Portrait: Pavel Chekov
    - Remember this as target *"paval_chekov"*
    - **Change Leader Birthday:**
      - BIRTHDAY: 2241

### Flags set

`pavel_chekov`

## Option 2 of 2: Decommission the ship.

Button text key: `STH_federation_story.929.b`

### Effects

- Gain Alloys +1000, Deuterium +50, Dilithium +10, Minerals +500
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Pavel Chekov
  - +35 Set Age
  - +4 Skill
  - Gender: Male
  - Randomize Traits: **no**
  - Custom Description: Pavel Chekov, born in Russia, Earth served as a Starfleet officer during the latter half of the 23rd century. First as the navigator and then Security Officer aboar the Enterprise.
  - **Traits:**
    - Trait: Security Chief
    - Trait: Careful
  - **Effect:**
    - Change Background Job: Chief Tactical Officer
    - Set leader flag *"pavel_chekov"*
    - Change Leader Portrait: Pavel Chekov
    - Remember this as target *"paval_chekov"*
    - **Change Leader Birthday:**
      - BIRTHDAY: 2241

### Flags set

`pavel_chekov`

## Triggered By (1)

Events that fire this event:

- [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) (`STH_federation_story.926`) - via option 1 "This is a miracle."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`)
- depth 1: [Abandon Ship](https://www.stnewhorizons.org/ai/events/STH_federation_story.924.md) (`STH_federation_story.924`)
- depth 1: [Of all the souls \[wrath_of_khan_2.GetName\] was the most human](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) (`STH_federation_story.925`)
- depth 1: [Or the one](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) (`STH_federation_story.928`)
- depth 2: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) (`STH_federation_story.926`)
- depth 3: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.927.md) (`STH_federation_story.927`)
- depth 3: [Reliant Salvageable](https://www.stnewhorizons.org/ai/events/STH_federation_story.929.md) (`STH_federation_story.929`) <- **this event**

## Flags set by this event

`pavel_chekov`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
