# STH_maquis_story.4

- **Type:** Event
- **ID:** `STH_maquis_story.4`
- **Listed in:** [Events > STH_maquis_story](https://www.stnewhorizons.org/ai/events/groups/sth-maquis-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_maquis_story&selectedEvent=STH_maquis_story.4](https://www.stnewhorizons.org/events.html?namespace=STH_maquis_story&selectedEvent=STH_maquis_story.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_maquis_story` (faction: generic, category: story, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_maquis_story_events.txt`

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
    - Ethos: Root.From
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
      - Set country flag *"maquisRebels"*
      - Remember this as target *"maquisCountry"*
      - Set Graphical Culture: Maquis 01
      - **Copy Techs From:**
        - **Target:** root.from
        - **Except:**
      - Apply opinion modifier *"opinion_unsupported_colonists"* towards The root scope
      - Set Starting Resources: **yes**
  - Transfer ownership to: Target "maquisCountry"
  - **The star system:**
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "maquisCountry"
- **Every System Within Border:**
  - **Where:**
    - Star flag *"neutralFrom:@From"* is set
  - Remove star flag *"neutralFrom:@From"*
  - **If the following is true:**
    - starbase exists
  - **Then do:**
    - **Starbase:**
      - Transfer ownership to: Target "maquisCountry"
  - **Every System Planet:**
    - **Where:**
      - Is a colony
    - Transfer ownership to: Target "maquisCountry"
- **Target "maquisCountry":**
  - **The root scope -> The source:**
    - Remember this as target *"originalCountry"*
  - Remember this as target *"rebelCountry"*
  - Generate Nz Rebel Fleet: **yes**
- **The newly created fleet:**
  - Transfer ownership to: Target "maquisCountry"
  - Set Location: Event Target:MaquisCountry.Capital Scope
- **The source:**
  - Trigger event [STH_maquis_story.30](https://www.stnewhorizons.org/ai/events/STH_maquis_story.30.md) after 2 days
- **The source's source:**
  - Trigger event [STH_maquis_story.31](https://www.stnewhorizons.org/ai/events/STH_maquis_story.31.md) after 2 days

## Triggered By (1)

Events that fire this event:

- [`STH_maquis_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.1.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.30.md) (`STH_maquis_story.30`) - from the event's own effects (not a specific option)
- [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.31.md) (`STH_maquis_story.31`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_maquis_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_maquis_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.1.md)
- depth 1: [`STH_maquis_story.4`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.4.md) <- **this event**

## Flags set by this event

`maquisRebels`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
