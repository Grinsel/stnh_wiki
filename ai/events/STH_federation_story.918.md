# Round Perdition's Flames

- **Type:** Event
- **ID:** `STH_federation_story.918`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.918](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.918)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Round Perdition's Flames (text key `STH_federation_story.918.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_reliant` ([image](https://www.stnewhorizons.org/pictures/reliant.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Khan's ambush has left our fleets vulnerable and \[wrath_of_khan_fed_leader.GetName\] knows that if Khan destroys them there will be nothing stopping them from using the weapon and setting up their own empire with the potential to strike out at the heart of the Federation. Khan and his followers must be stopped here and now.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "wok completed project planet" exists
- **Then do:**
  - **Target "wok completed project planet":**
    - Remember this as target *"federation_khan_invasion"*
- **Otherwise, if:**
  - Target "wok planet2" exists
- **Then do:**
  - **Target "wok planet2":**
    - Remember this as target *"federation_khan_invasion"*
- **Otherwise:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Wok Planet
    - Remember this as target *"federation_khan_invasion"*
- Set country flag *"federation_khan_war"*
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
  - Name: Khan'S Wrath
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
  - Remember this globally as target *"AugmentsCountryKhan"*
  - Set Graphical Culture: Generic 01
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
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"AugmentsCountryKhan"* is set
  - **Create a new leader:**
    - Class: Commander
    - Species: Last Created Species
    - Name: Khan Noonien Singh
    - +5 Skill
    - **Traits:**
      - Trait: Genetically Augmented
      - Trait: Army Veteran
      - Trait: Retired Fleet Officer
  - **The newly created leader:**
    - Set Gender: Male
    - Change Leader Portrait: Khan Noonien Singh 2
    - Set leader flag *"khan_noonien_singh"*
    - Remember this globally as target *"khan_noonien_singh"*
- Create Reliant Fleet: **yes**
- **The newly created fleet:**
  - Set fleet flag *"reliant_fleet_khan"*
  - Set Location: Event Target:Federation Khan Invasion
  - Transfer ownership to: Target "AugmentsCountryKhan"
  - Transfer control to: Target "AugmentsCountryKhan"
  - Assign leader: Target "khan noonien singh"
- Create Augment Fleet: **yes**
- **The newly created fleet:**
  - Set Location: Event Target:Federation Khan Invasion
  - Transfer ownership to: Target "AugmentsCountryKhan"
  - Transfer control to: Target "AugmentsCountryKhan"
- Create Augment Fleet: **yes**
- **The newly created fleet:**
  - Set Location: Event Target:Federation Khan Invasion
  - Transfer ownership to: Target "AugmentsCountryKhan"
  - Transfer control to: Target "AugmentsCountryKhan"

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_federation_story.918.a`

**Tooltip:** *Defeat Khan aboard the Reliant to end the threat of Khan Noonien Singh once and for all, but should he defeat and kill your admiral's ship, they will claim this system and use the Genesis device.* (key `STH_federation_story.918.a.tooltip`)

## Triggered By (1)

Events that fire this event:

- [Khaaaannnn](https://www.stnewhorizons.org/ai/events/STH_federation_story.917.md) (`STH_federation_story.917`) - via option 3 "You cannot be allowed to keep Genesis!"

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Khaaaannnn](https://www.stnewhorizons.org/ai/events/STH_federation_story.917.md) (`STH_federation_story.917`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khaaaannnn](https://www.stnewhorizons.org/ai/events/STH_federation_story.917.md) (`STH_federation_story.917`)
- depth 1: [Round Perdition's Flames](https://www.stnewhorizons.org/ai/events/STH_federation_story.918.md) (`STH_federation_story.918`) <- **this event**

## Flags set by this event

`AugmentsCountryKhan`, `federation_khan_war`, `khan_noonien_singh`, `reliant_fleet_khan`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
