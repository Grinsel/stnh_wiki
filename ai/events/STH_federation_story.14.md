# Augmented Realities

- **Type:** Event
- **ID:** `STH_federation_story.14`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.14](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Augmented Realities (text key `STH_federation_story.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_Augments3` ([image](https://www.stnewhorizons.org/pictures/augments3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Our intelligence operatives have discovered something alarming. A group of Humans have declared a state for themselves in a star system they've named 'Navam Satara'.

Claiming to be the inheritors of the Great Khanate under Khan Noonien Singh, their population is comprised of genetically engineered supermen and women gestated from caches of embryos left over from the Eugenics War and stolen from \[Root.GetName\] storage recently.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of these:**
    - Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map.
    - Galaxy Size: Lore Milky Way Galaxy (mirror) Approx 3K+ Lore Star Systems 95+ Empires Mirror Universe Scenario A unique, scripted scenario: Experience the Mirror Universe alternative dimension, as played on a mirrored version of the 3K lore map. Your selected empire will automatically be converted into its mirror counterpart. Dev Note: Unlike the other Mirror Maps, this map does not reverse the star's coordinates.
- **Then do:**
  - **If the following is true:**
    - **Any System:**
      - **Any System Planet:**
        - Has Carrier Flag: Augment Research Target 1
  - **Then do:**
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Augment Research Target 1
      - **Spawn System:**
        - Min Distance: at least 75
        - Max Distance: at most 125
        - Initializer: Augment System Event Spawn
  - **Otherwise:**
    - **The capital planet:**
      - **Spawn System:**
        - Min Distance: at least 75
        - Max Distance: at most 125
        - Initializer: Augment System Event Spawn
  - **Pick a random country:**
    - **Where:**
      - Country flag *"augment_khanate"* is set
    - Remember this globally as target *"augment_khanate"*
    - Establish Communications No Message: Root
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - **Not:** Is the same as The root scope
    - Trigger event [STH_federation_story.16](https://www.stnewhorizons.org/ai/events/STH_federation_story.16.md)
- **If the following is true:**
  - Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map.
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Navan Vishav
    - Remember this globally as target *"navan_vishav"*
    - Ensure Human Exist: **yes**
    - **Create a new country:**
      - Name: Augment Khanate
      - Ship Prefix: KV
      - Type: Fail text
      - Ignore Initial Colony Error: **yes**
      - Authority: Imperial
      - **Civics:**
        - Civic: Strength through Purity
        - Civic: Artificial Selection
      - Name List: Human
      - **Ethos:**
        - Ethic: Xenophobe
        - Ethic: Authoritarian
        - Ethic: Militarist
      - Species: Event Target:HumanSpecies
      - **Flag:**
        - **Icon:**
          - Category: Trek
          - File: Khanate.Dds
        - **Background:**
          - Category: Backgrounds
          - File: Flame Circle.Dds
        - **Colors:**
          - red
          - orange
          - null
          - null
      - **Effect:**
        - Set Graphical Culture: Generic 05
        - Set country flag *"generic_ent"*
        - Set country flag *"alpha_beta_empire"*
        - Set country flag *"init_spawned"*
        - Set country flag *"significant_power"*
        - Set country flag *"augment_khanate"*
        - Remember this globally as target *"augment_khanate"*
        - Adopt tradition: **Eugenic Traditions**
        - Adopt tradition: **Eugenics Labs**
        - Adopt tradition: **The evolution of man**
        - **The species:**
          - **Create a new species:**
            - Is Mod: **yes**
            - Name: Human Augment
            - Plural: Human Augments
            - Class: This
            - Portrait: This
            - **Traits:**
              - Trait: Strong
              - Trait: Resilient
              - Trait: Intelligent
              - Trait: Master Geneticists
              - Trait: Adaptive
              - Ideal Planet Class: Class M-O (Temperate)
            - Homeworld: This
            - **Effect:**
              - Set species flag *"augmented_human"*
              - Set Species Homeworld: Event Target:Navan Vishav
              - Remember this globally as target *"humanAugmentSpecies"*
        - **The newly created country:**
          - **Give Technology:**
            - Tech: Patrol Frigate Blueprints
            - Message: **no**
          - **Give Technology:**
            - Tech: Pulse Cannons
            - Message: **no**
          - **Give Technology:**
            - Tech: Augmented Warriors
            - Message: **no**
          - Remove modifier **"Equal Rights"**
          - **If the following is true:**
            - Is AI-controlled
          - **Then do:**
            - Apply modifier **"AI Bonuses"** for -1 days
          - Trigger event [STH_augment.1](https://www.stnewhorizons.org/ai/events/STH_augment.1.md) after 1 days
        - **Last Created Species:**
          - Remember this as target *"humanAugmentSpecies"*
          - **Rename Species:**
            - Name List: Human Augment Name
          - Set species flag *"humanAugment"*
        - **Change Dominant Species:**
          - Species: Event Target:HumanAugmentSpecies
          - Change All: **yes**
        - **If the following is true:**
          - Target "united federation of planets" exists
        - **Then do:**
          - **Copy Techs From:**
            - **Target:** event_target:united_federation_of_planets
        - **Otherwise:**
          - **Copy Techs From:**
            - **Target:** event_target:united_earth
    - Transfer ownership to: Target "augment khanate"
    - **Generate Starting Pops:**
      - +5500 Pops Species 1
      - Pops Ethic 1: Fanatic Militarist
    - Generate Major Empire Start Fleets: **yes**
    - Build: **Administration Complex**
    - Build: **Frontier Hospital**
    - Build: **Alloy Foundries**
    - Build: **Regional Academy**
    - Set Capital: **yes**
    - Rename to **"Navam Vishav"**
    - **The star system:**
      - Remove star flag *"event_sealed"*
      - Remove modifier **"Sealed System"**

## Options (2)

1. This is worrying!
2. Become Augment Khanate.

## Option 1 of 2: This is worrying!

Button text key: `STH_federation_story.14.a`

## Option 2 of 2: Become Augment Khanate.

Button text key: `STH_federation_story.14.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.17](https://www.stnewhorizons.org/ai/events/STH_federation_story.17.md)

### Triggers events

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.17.md) (`STH_federation_story.17`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Set global flag *"augmentVirusPossible"*

## Triggered By (2)

Events that fire this event:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.9.md) (`STH_federation_story.9`) - via its own effects (not a specific option)
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.13.md) (`STH_federation_story.13`) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [`STH_augment.1`](https://www.stnewhorizons.org/ai/events/STH_augment.1.md) - from the event's own effects (not a specific option)
- [Incoming Intelligence](https://www.stnewhorizons.org/ai/events/STH_federation_story.16.md) (`STH_federation_story.16`) - from the event's own effects (not a specific option)
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.17.md) (`STH_federation_story.17`) - from option 2

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`)
- depth 1: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) (`STH_federation_story.2`)
- depth 2: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.3.md) (`STH_federation_story.3`)
- depth 3: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.8.md) (`STH_federation_story.8`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.9.md) (`STH_federation_story.9`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.14.md) (`STH_federation_story.14`) <- **this event**

## Flags set by this event

`alpha_beta_empire`, `augment_khanate`, `augmented_human`, `augmentVirusPossible`, `generic_ent`, `humanAugment`, `init_spawned`, `significant_power`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
