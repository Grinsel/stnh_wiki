# Augmented Realities

- **Type:** Event
- **ID:** `STH_federation_story.10`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Augmented Realities (text key `STH_federation_story.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:augment_research_target_2`
- **Picture:** `sth_GFX_evt_Augments2` ([image](https://www.stnewhorizons.org/pictures/augments2.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Having arrived at the research station orbiting \[augment_research_target_2.GetName\], it is quickly apparent that all is not well on the station.

Several hull breaches are detected, and a number of bodies float dead alongside the station.

As a security team prepares to board the station, proximity alerts trigger. Vessels of an alien design swarm from their position on the far side of the station, weapons engaged.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"augmentTargetCountry"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"klingon_empire"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Remember this as target *"augmentStolenVesselCountry"*
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Has Normal Events: **yes**
      - Country type is **Fail text**
    - Remember this as target *"augmentStolenVesselCountry"*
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
- **The newly created country:**
  - Remember this as target *"augmentKhanate"*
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
  - Set country flag *"AugmentsCountry2"*

## Options (1)

1. Red alert, weapons online!

## Option 1 of 1: Red alert, weapons online!

Button text key: `STH_federation_story.10.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "augmentKhanate":**
    - **Create a new leader:**
      - Class: Commander
      - Species: Owner Species
      - Name:
      - +5 Skill
      - **Traits:**
        - Trait: Unyielding
    - **The newly created leader:**
      - Remember this as target *"augmentAdmiral"*
  - Create Augment Fleet: **yes**
  - **The newly created fleet:**
    - Set Location: Event Target:Augment Research Target 2
    - Transfer ownership to: Target "augmentKhanate"
    - Transfer control to: Target "augmentKhanate"
    - Trigger event [STH_federation_story.12](https://www.stnewhorizons.org/ai/events/STH_federation_story.12.md) after 360 days (random delay up to 30 days)
    - Assign leader: Target "augmentAdmiral"

## Triggered By (1)

Events that fire this event:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.8.md) (`STH_federation_story.8`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_federation_story.12`](https://www.stnewhorizons.org/ai/events/STH_federation_story.12.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`)
- depth 1: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) (`STH_federation_story.2`)
- depth 2: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.3.md) (`STH_federation_story.3`)
- depth 3: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.8.md) (`STH_federation_story.8`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.10.md) (`STH_federation_story.10`) <- **this event**

## Flags set by this event

`AugmentsCountry2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
