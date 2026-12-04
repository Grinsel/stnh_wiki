# Civil War

- **Type:** Event
- **ID:** `STH_vulcan_story.1022`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1022](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Civil War (text key `STH_vulcan_story.1022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

Extreme measures designed to end Syrrannite protests have backfired. While violence is anathema to the Syrrannite movement, enough now feel that there is but one way to preserve \[Root.GetSpeciesName\] society.

Consolidating their position on colony worlds and with a portion of the fleet, the self proclaimed Confederacy of Surak has taken arms against the \[Root.GetName\].

## Trigger Conditions

The event can only fire if:

- Is a Vulcan story empire
- Is Tng Era: **no**

## Options (1)

1. Most unfortunate.

## Option 1 of 1: Most unfortunate.

Button text key: `STH_vulcan_story.1022.a`

### Effects

- ***Behind the scenes:***
  - Remove country flag *"syrrannite_crisis"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
      - Is a colony
      - Is Under Colonization: **no**
    - Remember this as target *"rebelPlanet"*
  - **Target "rebelPlanet":**
    - Create Confederacy Of Surak Country: **yes**
    - **The star system:**
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: Target "confederacyOfSurak"
    - Transfer ownership to: Target "confederacyOfSurak"
    - **Target "confederacyOfSurak":**
      - Establish Communications No Message: Root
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
      - **Copy Techs From:**
        - **Target:** root
        - **Except:**
      - **Add Casus Belli:**
        - Type: Cb Civil War Rebel
        - Who: Root
        - `days = 10000`
      - **Declare War:**
        - **Target:** root
        - Name: Vulcan Civil War
        - Attacker War Goal: Wg Civil War Rebel
      - Apply modifier **"Confederacy of Surak"**
      - +1 Create Fleet From Naval Cap
  - **Every Relation:**
    - Trigger event [STH_vulcan_story.1023](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1023.md) after 3 days

### Triggers events

- [\[From.GetSpeciesName\] Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1023.md) (`STH_vulcan_story.1023`)

## Triggered By (3)

Events that fire this event:

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) (`STH_vulcan_story.1021`) - via option 1 "Surpress dissent."
- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1029.md) (`STH_vulcan_story.1029`) - via option 1 "Surpress Syrrannite dissent."
- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1056.md) (`STH_vulcan_story.1056`) - via option 1 "Surpress Syrranite dissent."

## Triggers (1)

Events this event fires:

- [\[From.GetSpeciesName\] Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1023.md) (`STH_vulcan_story.1023`) - from option 1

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
- depth 7: [Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1022.md) (`STH_vulcan_story.1022`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
