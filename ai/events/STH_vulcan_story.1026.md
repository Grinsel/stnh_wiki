# \[Root.GetSpeciesName\] Reformation

- **Type:** Event
- **ID:** `STH_vulcan_story.1026`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1026](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1026)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** \[Root.GetSpeciesName\] Reformation (text key `STH_vulcan_story.1026.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

With the Kir'Shara revealed to the public, the teachings of Surak are no longer mired in assumption and the vagaries of oral tradition. The Syrrannite movement is shown to be an accurate representation of Surak's beliefs.

As this new reality is absorbed, Syrrannites old and new sweep into power.

Reflecting the broader changes to \[Root.GetSpeciesName\] culture that are about to take place, the \[Root.GetName\] will be reformed into the Confederacy of Surak.

## Trigger Conditions

The event can only fire if:

- Is a Vulcan story empire

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vulcan_story.1026.a`

### Effects

- ***Behind the scenes:***
  - Add Relic: Kir'Shara
  - Remove country flag *"syrrannite_crisis"*
  - Rename to **"Confederacy of Surak"**
  - **Change government:**
    - Authority: Democratic
    - **Civics:**
      - Civic: Kir'Shara
      - Civic: Efficient Bureaucracy
  - Clear Ethos: **yes**
  - Country Add Ethic: Pacifist
  - Country Add Ethic: Spiritualist
  - Country Add Ethic: Xenophile
  - Remove country flag *"vulcan_high_command"*
  - Set country flag *"confederacy_of_surak"*
  - Remember this globally as target *"vulcanCountry"*
  - **Change Country Flag:**
    - **Icon:**
      - Category: Trek
      - File: Vulcan.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - customcolor2018
      - customcolor1501
      - null
      - null
  - **If the following is true:**
    - **The root scope:**
      - Country flag *"syrranniteBaseAttacked"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Random Ruler
      - Species: Event Target:VulcanSpecies
      - Name: T'Pau
      - +3 Skill
    - **The newly created leader:**
      - Set Gender: Female
      - Remember this as target *"surakLeader"*
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Random Ruler
      - Species: Event Target:VulcanSpecies
      - Name: Syrran
      - +3 Skill
    - **The newly created leader:**
      - Set Gender: Male
      - Remember this as target *"surakLeader"*
  - Assign leader: Target "surakLeader"
  - **Every Relation:**
    - Trigger event [STH_vulcan_story.1027](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1027.md) after 3 days
  - **Every Relation:**
    - End Rivalry: Root
    - **The root scope:**
      - End Rivalry: Prev
  - **If the following is true:**
    - Has Special Project: Send in Strike Team
  - **Then do:**
    - **Abort Special Project:**
      - Type: Send in Strike Team
  - Remove country flag *"andor_weytahn_hostage"*
  - Remove country flag *"andor_weytahn_help_rejected"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"andorian_empire"* is set
    - Remember this as target *"kir_shara_andorian_empire"*
  - **If the following is true:**
    - Target "kir shara andorian empire" exists
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Kir Shara Andorian Empire
      - Modifier: Old grievances
    - **Remove Opinion Modifier:**
      - Who: Event Target:Kir Shara Andorian Empire
      - Modifier: The 2050 Territorial Compromise Treaty
    - Apply opinion modifier *"territorial_compromise_treaty"* towards Target "kir shara andorian empire"
    - **Add Trust:**
      - `amount = 35`
      - Who: Event Target:Kir Shara Andorian Empire
    - **Target "kir shara andorian empire":**
      - Remove country flag *"andor_weytahn_claimed"*
      - **Remove Opinion Modifier:**
        - Who: Root
        - Modifier: Old grievances
      - **Remove Opinion Modifier:**
        - Who: Root
        - Modifier: The 2050 Territorial Compromise Treaty
      - Apply opinion modifier *"territorial_compromise_treaty"* towards The root scope
      - **Add Trust:**
        - `amount = 35`
        - Who: Root
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Planet Weytahn
      - Remove modifier **"Andorian Siege of Weytahn"**
      - **The star system:**
        - **Remove Claims:**
          - Who: Event Target:Kir Shara Andorian Empire

### Triggers events

- [\[From.GetSpeciesName\] Reformation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1027.md) (`STH_vulcan_story.1027`)

### Flags set

`confederacy_of_surak`

## Triggered By (3)

Events that fire this event:

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) (`STH_vulcan_story.1021`) - via option 3 "Reveal the Kir'Shara."
- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1029.md) (`STH_vulcan_story.1029`) - via option 3 "Reveal the Kir'Shara."
- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1056.md) (`STH_vulcan_story.1056`) - via option 3 "Reveal the Kir'Shara."

## Triggers (1)

Events this event fires:

- [\[From.GetSpeciesName\] Reformation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1027.md) (`STH_vulcan_story.1027`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`)
- depth 4: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1053.md) (`STH_vulcan_story.1053`)
- depth 5: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) (`STH_vulcan_story.1055`)
- depth 6: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1056.md) (`STH_vulcan_story.1056`)
- depth 7: [\[Root.GetSpeciesName\] Reformation](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1026.md) (`STH_vulcan_story.1026`) <- **this event**

## Flags set by this event

`confederacy_of_surak`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
