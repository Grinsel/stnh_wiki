# STH_maquis_dmz_story.4

- **Type:** Event
- **ID:** `STH_maquis_dmz_story.4`
- **Listed in:** [Events > STH_maquis_dmz_story](https://www.stnewhorizons.org/ai/events/groups/sth-maquis-dmz-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.4](https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_maquis_dmz_story` (faction: generic, category: story, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_maquis_dmz_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source (3rd level):**
  - **Create Rebels:**
    - Name:
    - Authority: Root.From
    - **Civics:**
      - Civic: Guerrilla Economics
      - Civic: Freedom Fighters
    - Species: Root.From
    - **Ethos:**
      - Ethic: Militarist
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Maquis.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - customcolor1001
        - customcolor2001
        - null
        - null
    - **Effect:**
      - Set Country Type: Fail text
      - **Create a new leader:**
        - Class: Random Ruler
        - Species: Owner Species
        - Name:
        - Skill:
      - Set Maquis Name: **yes**
      - Set country flag *"maquisRebelsDMZ"*
      - Remember this as target *"maquisCountryDMZ"*
      - Set Graphical Culture: Maquis 01
      - Remember this globally as target *"maquisCountryDMZ"*
      - Add Appropriate Start Techs: **yes**
      - **Copy Techs From:**
        - **Target:** event_target:united_federation_of_planets
      - **Copy Techs From:**
        - **Target:** event_target:cardassian_union
      - Apply opinion modifier *"opinion_unsupported_colonists"* towards The root scope
      - Set Starting Resources: **yes**
      - Apply modifier **"Rebellion Advantage Naval Capacity Bonus"** for -1 days
  - Transfer ownership to: Target "maquisCountryDMZ"
  - **The star system:**
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "maquisCountryDMZ"
- **Every System Within Border:**
  - **Where:**
    - Star flag *"dmzFrom:@From"* is set
  - Remove star flag *"dmzFrom:@From"*
  - **If the following is true:**
    - starbase exists
  - **Then do:**
    - **Starbase:**
      - Transfer ownership to: Target "maquisCountryDMZ"
  - **Every System Planet:**
    - **Where:**
      - Is a colony
    - Transfer ownership to: Target "maquisCountryDMZ"
- **Target "maquisCountryDMZ":**
  - **The root scope -> The source:**
    - Remember this as target *"originalCountry"*
  - Remember this as target *"rebelCountry"*
  - Generate Nz Rebel Fleet: **yes**
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - Trigger event [STH_maquis_dmz_story.40](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.40.md) after 360 days (random delay up to 10 days)
  - Apply opinion modifier *"opinion_demanded_subjectization"* towards Target "cardassian union"
- **The newly created fleet:**
  - Transfer ownership to: Target "maquisCountryDMZ"
  - Set Location: Event Target:MaquisCountryDMZ.Capital Scope
- **Target "cardassian union":**
  - Apply opinion modifier *"opinion_insult"* towards Target "maquisCountryDMZ"
  - Apply opinion modifier *"opinion_cardassians_disdain"* towards Target "maquisCountryDMZ"
- **The source:**
  - Trigger event [STH_maquis_dmz_story.30](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.30.md) after 2 days
- **Target "cardassian union":**
  - Trigger event [STH_maquis_dmz_story.31](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.31.md) after 2 days

## Triggered By (1)

Events that fire this event:

- [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The Maquis](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.30.md) (`STH_maquis_dmz_story.30`) - from the event's own effects (not a specific option)
- [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.31.md) (`STH_maquis_dmz_story.31`) - from the event's own effects (not a specific option)
- [`STH_maquis_dmz_story.40`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.40.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md)
- depth 1: [`STH_maquis_dmz_story.4`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.4.md) <- **this event**

## Flags set by this event

`maquisRebelsDMZ`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
