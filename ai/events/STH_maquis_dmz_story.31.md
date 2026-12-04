# The \[FromFrom.GetName\]

- **Type:** Event
- **ID:** `STH_maquis_dmz_story.31`
- **Listed in:** [Events > STH_maquis_dmz_story](https://www.stnewhorizons.org/ai/events/groups/sth-maquis-dmz-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.31](https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_maquis_dmz_story` (faction: generic, category: story, 17 events)
- **Title:** The \[FromFrom.GetName\] (text key `STH_maquis_story.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_maquisValJean` ([image](https://www.stnewhorizons.org/pictures/maquisValJean.webp))
- **Source file:** `STH_maquis_dmz_story_events.txt`

## Description

Almost unthinkably \[From.GetSpeciesName\] terrorists in the \[FromFromFrom.GetName\] have declared their independence and established a new state, the \[FromFrom.GetName\].

They have vowed to defend their homes no matter the cost to innocent lives.

Many on \[Root.Capital.GetName\] urge support for our own colonists in the region, whether by granting them independence to fight the \[FromFrom.GetName\] aggressors, or by demonstrating the full might of the \[Root.GetName\] and crushing them.

## Options (3)

1. Understood.
2. Establish a client state for a proxy war.
3. Crush the \[FromFrom.GetName\].

## Option 1 of 3: Understood.

Button text key: `STH_maquis_story.31.a`

### Effects

- ***Behind the scenes:***
  - **The source (3rd level):**
    - **Every System Within Border:**
      - **Where:**
        - Star flag *"dmzFrom:@Root"* is set
      - Remove star flag *"dmzFrom:@Root"*
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: The root scope
      - **Every System Planet:**
        - **Where:**
          - Is a colony
        - Transfer ownership to: The root scope

## Option 2 of 3: Establish a client state for a proxy war.

Button text key: `STH_maquis_story.31.b`

### Effects

- ***Behind the scenes:***
  - **The source (3rd level):**
    - **Random System Within Border:**
      - **Where:**
        - **Any System Planet:**
          - Is a colony
      - **Random System Planet:**
        - **Where:**
          - Is a colony
        - **Create Rebels:**
          - Name:
          - Authority: Root
          - Species: Root
          - Ethos: Root
          - Flag:
          - **Effect:**
            - **Create a new leader:**
              - Class: Random Ruler
              - Species: Owner Species
              - Name:
              - Skill:
            - Set Rebel Flag: **yes**
            - Rename to **"\[This.GetSpeciesName\] Colonies"**
            - Set Country Type: Fail text
            - Set Graphical Culture: Generic 02
            - Set country flag *"antagonistColonyCountry"*
            - Remember this globally as target *"antagonistColonyCountry"*
            - Add Appropriate Start Techs: **yes**
            - **Copy Techs From:**
              - **Target:** event_target:united_federation_of_planets
            - **Copy Techs From:**
              - **Target:** event_target:cardassian_union
            - Add Appropriate Start Techs: **yes**
            - Remember this as target *"antagonistProxy"*
            - Apply opinion modifier *"opinion_proxy_state"* towards The root scope -> The source
            - Set Starting Resources: **yes**
            - **The root scope -> The source:**
              - Trigger event [STH_maquis_dmz_story.32](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.32.md) after 4 days
            - Apply modifier **"Rebellion Advantage Naval Capacity Bonus"** for -1 days
    - **Every System Within Border:**
      - **Where:**
        - Star flag *"dmzFrom:@Root"* is set
      - Remove star flag *"dmzFrom:@Root"*
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: Target "antagonistColonyCountry"
      - **Every System Planet:**
        - **Where:**
          - Is a colony
        - Transfer ownership to: Target "antagonistColonyCountry"
    - **Target "antagonistColonyCountry":**
      - **Add Casus Belli:**
        - Type: Cb Total Conquest
        - Who: Fromfrom
        - `days = 10000`
      - **Declare War:**
        - **Target:** fromfrom
        - Attacker War Goal: Wg Total Conquest
      - **The root scope:**
        - Remember this as target *"originalCountry"*
      - Remember this as target *"rebelCountry"*
      - Generate Nz Rebel Fleet: **yes**
    - **The newly created fleet:**
      - Transfer ownership to: Target "antagonistColonyCountry"
      - Set Location: Event Target:AntagonistColonyCountry.Capital Scope

### Triggers events

- [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.32.md) (`STH_maquis_dmz_story.32`)

### Flags set

`antagonistColonyCountry`

## Option 3 of 3: Crush the \[FromFrom.GetName\].

Button text key: `STH_maquis_story.31.c`

### Effects

- ***Behind the scenes:***
  - **The source (3rd level):**
    - **Every System Within Border:**
      - **Where:**
        - Star flag *"dmzFrom:@Root"* is set
      - Remove star flag *"dmzFrom:@Root"*
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: The root scope
      - **Every System Planet:**
        - **Where:**
          - Is a colony
        - Transfer ownership to: The root scope
  - **Add Casus Belli:**
    - Type: Cb Total Conquest
    - Who: Fromfrom
    - `days = 10000`
  - **Declare War:**
    - **Target:** fromfrom
    - Attacker War Goal: Wg Total Conquest
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_maquis_dmz_story.33](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.33.md) after 4 days

### Triggers events

- [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.33.md) (`STH_maquis_dmz_story.33`)

## Triggered By (1)

Events that fire this event:

- [`STH_maquis_dmz_story.4`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.4.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.32.md) (`STH_maquis_dmz_story.32`) - from option 2
- [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.33.md) (`STH_maquis_dmz_story.33`) - from option 3

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md)
- depth 1: [`STH_maquis_dmz_story.4`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.4.md)
- depth 2: [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.31.md) (`STH_maquis_dmz_story.31`) <- **this event**

## Flags set by this event

`antagonistColonyCountry`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
