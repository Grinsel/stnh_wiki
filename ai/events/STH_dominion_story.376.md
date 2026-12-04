# What you leave behind

- **Type:** Event
- **ID:** `STH_dominion_story.376`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.376](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.376)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** What you leave behind (text key `STH_dominion_story.376.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `cardassian_room` ([image](https://www.stnewhorizons.org/pictures/cardassian_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The quadrant has been left in ruins following the Dominion War, with millions dead and whole worlds left in ruin. The Liberation Front proved to be a valuable ally, to you during the war, we now ask for your support to take back control of the Cardassian Union and ensure that all vestiges of the Dominion are removed from my homeworld and our quadrant.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_rebellion"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - **The species:**
        - Species class is **Humanoid**
    - Remember this as target *"cardassian_rebellion_leader"*
- **Random Galaxy Fleet:**
  - **Where:**
    - Fleet flag *"deep_space_nine_fleet"* is set
  - Transfer ownership to: Target "united federation of planets"

## Options (2)

1. Support Cardassian Freedom.
2. We do not need them.

## Option 1 of 2: Support Cardassian Freedom.

Button text key: `STH_dominion_story.376.a`

### Effects

- Apply opinion modifier *"opinion_we_liberated"* towards Target "cardassian union"
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Set Subject Of:**
    - Who: None
  - Apply modifier **"Demilitarisation Penalty"** for 3600 days
  - Apply opinion modifier *"opinion_genocidal_our_species"* towards Target "the dominion"
  - Apply opinion modifier *"opinion_aided_us_in_battle"* towards Target "quadrant invasion target"
  - Apply opinion modifier *"opinion_trust"* towards Target "quadrant invasion target"
  - Apply opinion modifier *"opinion_apocalypse_saviors"* towards Target "quadrant invasion target"
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_rebellion"* is set
  - **Every Owned Starbase:**
    - **Where:**
      - Has Starbase Flag: Former Cardassian Union Station
    - Transfer ownership to: Target "cardassian union"
  - **For every owned leader:**
    - **Where:**
      - Is Species: Event Target:CardassianSpecies
    - Transfer ownership to: Target "cardassian union"
  - **For every owned fleet:**
    - Transfer ownership to: Target "cardassian union"
  - Destroy country: yes
- **For every system:**
  - **Where:**
    - Star flag *"former_cardassian_union_system"* is set OR Star flag *"former_cardassian_union_system"* is set
    - **Not:** Is owned by Target "cardassian union"
  - **Starbase:**
    - Transfer ownership to: Target "cardassian union"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x100)** if Global flag *"galactic_war_YES"* is set

## Option 2 of 2: We do not need them.

Button text key: `STH_dominion_story.372.b`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
