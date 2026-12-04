# Terran Empire under attack!

- **Type:** Event
- **ID:** `STH_terran_story.206`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.206](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.206)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** Terran Empire under attack! (text key `STH_terran_story.206.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_vengeance` ([image](https://www.stnewhorizons.org/pictures/vengeance.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

Khan Noonien Singh's sudden appearance across universes and dimensions as a result of the experiments has given the genetically engineered human a new opportunity to place his augmented human's at the top of the food chain. His ship is powerful and his determination to take over the Terran Empire in a show of power is unquestionable. He must be stopped.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Terran Augment Invasion
  - Remember this as target *"terran_augment_invasion"*
- Set country flag *"terran_vengeance_war"*
- **Create a new species:**
  - Name: Human Augment
  - Class: Humanoid
  - Portrait: HumanAugment
  - **Traits:**
    - Trait: Strong
    - Trait: Resilient
    - Trait: Intelligent
    - Ideal Planet Class: Class M-O (Temperate)
- **Create a new country:**
  - Name: Augment Khanate
  - Ship Prefix: KV
  - Type: Augments
  - Auto Delete: **no**
  - Species: Last Created Species
  - Ignore Initial Colony Error: **yes**
  - Authority: Dictatorial
  - Civics:
  - Name List: Human
  - **Ethos:**
    - Ethic: Xenophobe
    - Ethic: Authoritarian
  - Flag:
  - **Effect:**
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Remember this globally as target *"augmentKhanate_mirror"*
  - Set Graphical Culture: Terran
  - **Change Country Flag:**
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
  - Establish Communications No Message: Root
  - Set country flag *"AugmentsCountrymirror"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"AugmentsCountrymirror"* is set
  - **Create a new leader:**
    - Class: Commander
    - Species: Last Created Species
    - Name: Khan Noonien Singh
    - +5 Skill
    - **Traits:**
      - Trait: Army Veteran
      - Trait: Retired Fleet Officer
  - **The newly created leader:**
    - Set Gender: Male
    - Set leader flag *"khan_noonien_singh"*
    - Remember this globally as target *"khan_noonien_singh"*
- Create Vengeance Fleet: **yes**
- **The newly created fleet:**
  - Set Location: Event Target:Terran Augment Invasion
  - Transfer ownership to: Target "augmentKhanate mirror"
  - Transfer control to: Target "augmentKhanate mirror"
  - Assign leader: Target "khan noonien singh"

## Options (1)

1. For the Empire!

## Option 1 of 1: For the Empire!

Button text key: `STH_terran_story.206.a`

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission from experiment site](https://www.stnewhorizons.org/ai/events/STH_terran_story.205.md) (`STH_terran_story.205`) - via option 2 "War it is!"

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`)
- depth 1: [Incoming Transmission from experiment site](https://www.stnewhorizons.org/ai/events/STH_terran_story.205.md) (`STH_terran_story.205`)
- depth 1: [Experiment Complete](https://www.stnewhorizons.org/ai/events/STH_terran_story.207.md) (`STH_terran_story.207`)
- depth 2: [Terran Empire under attack!](https://www.stnewhorizons.org/ai/events/STH_terran_story.206.md) (`STH_terran_story.206`) <- **this event**
- depth 2: [Khan Noonien Singh Takes over the Empire](https://www.stnewhorizons.org/ai/events/STH_terran_story.210.md) (`STH_terran_story.210`)
- depth 2: [Disappointing results](https://www.stnewhorizons.org/ai/events/STH_terran_story.203.md) (`STH_terran_story.203`)

## Flags set by this event

`AugmentsCountrymirror`, `khan_noonien_singh`, `sth_event_country`, `terran_vengeance_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
