# Incoming Communication

- **Type:** Event
- **ID:** `STH_federation_story.907`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.907](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.907)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Incoming Communication (text key `STH_federation_story.907.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Greetings \[wok_2_leader.GetName\], my name is Khan Noonien Singh and I appear to have stumbled on your galaxy via a bizare anomaly, which seems to have been produced via the ignition of a substance we call Red Matter, whilst in produce of this ship here. The USS Enterprise is wanted for crimes against my people and they shall be destroyed.

We respectfully ask that you stay well out of our way, for your own sakes.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new species:**
  - Name: Human Augment
  - Class: Humanoid
  - Portrait: HumanAugment
  - **Traits:**
    - Trait: Strong
    - Trait: Resilient
    - Trait: Intelligent
    - Ideal Planet Class: Class M-O (Temperate)
- **Last Created Species:**
  - Set species flag *"augment_khanate"*
  - Remember this as target *"humanAugmentSpecies"*
- **Create a new country:**
  - Name: Augment Khanate
  - Ship Prefix: KV
  - Type: Augments
  - Auto Delete: **no**
  - Species: Last Created Species
  - Ignore Initial Colony Error: **yes**
  - Authority: Dictatorial
  - Civics:
  - Name List: Terran
  - **Ethos:**
    - Ethic: Xenophobe
    - Ethic: Authoritarian
  - Flag:
- **The newly created country:**
  - Remember this globally as target *"AugmentsCountryKhan"*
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
  - Set country flag *"AugmentsCountryKhan"*
  - Set country flag *"augment_khanate"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"AugmentsCountryKhan"* is set
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HumanAugmentSpecies
    - Name: Khan Noonien Singh
    - +2 Skill
    - Gender: Male
    - **Traits:**
      - Trait: Genetically Augmented
      - Trait: Army Veteran
      - Trait: Retired Fleet Officer
    - **Effect:**
      - Change Leader Portrait: Khan Noonien Singh (Kelvin)
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"augment_khanate_on_loan"*
      - Set leader flag *"khan_noonien_singh"*
      - Set leader flag *"khan_noonien_singh_alt"*
      - Remember this globally as target *"khan_noonien_singh_alt"*

## Options (2)

1. Capital punishment is not tolerated within the Federation.
2. We cannot allow you to destroy this ship.

## Option 1 of 2: Capital punishment is not tolerated within the Federation.

Button text key: `STH_federation_story.907.a`

### Effects

- **Response text:** A superior being such as myself cares not what the likes of you want. Turn around or you shall be next.
- *Dialog only - no gameplay effects*

## Option 2 of 2: We cannot allow you to destroy this ship.

Button text key: `STH_federation_story.907.b`

### Effects

- **Response text:** So be it.
- Trigger event [STH_federation_story.908](https://www.stnewhorizons.org/ai/events/STH_federation_story.908.md) after 1 days (random delay up to 3 days)
- Trigger event [STH_federation_story.909](https://www.stnewhorizons.org/ai/events/STH_federation_story.909.md) after 4 days

### Triggers events

- [The Vengeance turns its weapons on us](https://www.stnewhorizons.org/ai/events/STH_federation_story.908.md) (`STH_federation_story.908`)
- [Send a crew to the Enterprise](https://www.stnewhorizons.org/ai/events/STH_federation_story.909.md) (`STH_federation_story.909`)

## Triggers (2)

Events this event fires:

- [The Vengeance turns its weapons on us](https://www.stnewhorizons.org/ai/events/STH_federation_story.908.md) (`STH_federation_story.908`) - from option 2
- [Send a crew to the Enterprise](https://www.stnewhorizons.org/ai/events/STH_federation_story.909.md) (`STH_federation_story.909`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Incoming Communication](https://www.stnewhorizons.org/ai/events/STH_federation_story.907.md) (`STH_federation_story.907`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Incoming Communication](https://www.stnewhorizons.org/ai/events/STH_federation_story.907.md) (`STH_federation_story.907`) <- **this event**
- depth 1: [The Vengeance turns its weapons on us](https://www.stnewhorizons.org/ai/events/STH_federation_story.908.md) (`STH_federation_story.908`)
- depth 1: [Send a crew to the Enterprise](https://www.stnewhorizons.org/ai/events/STH_federation_story.909.md) (`STH_federation_story.909`)

## Flags set by this event

`augment_khanate`, `augment_khanate_on_loan`, `AugmentsCountryKhan`, `fixPortrait`, `khan_noonien_singh`, `khan_noonien_singh_alt`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
