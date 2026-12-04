# STH_agency.110

- **Type:** Event
- **ID:** `STH_agency.110`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.110](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_agency_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"foundedBRP"*
- **The source:**
  - Set Secondment Flags: **yes**
- **Create a new country:**
  - Name: The Borg Reclamation Project
  - Type: Agency
  - Authority: Agency
  - Civics: Root
  - Species: Root
  - Auto Delete: **no**
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Borg.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - blue
      - red
      - null
      - null
  - Ethos: Root
  - Ignore Initial Colony Error: **yes**
  - **Effect:**
    - Remember this globally as target *"borg_reclamation_project"*
    - Set country flag *"borg_reclamation_project"*
    - Establish Communications No Message: Root
    - Assign leader: Target "brp leader hugh borg"
- **Pick a random country:**
  - **Where:**
    - Country flag *"borg_reclamation_project"* is set
  - **Create a new leader:**
    - Class: Scientist
    - Name: Hugh
    - Species: Event Target:HumanSpecies
    - Gender: Male
    - +40 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Spark of Genius
      - Trait: Partially Assimilated
    - **Effect:**
      - Set leader flag *"leader_hugh_borg"*
      - Change Leader Portrait: HughBorg
      - Set leader flag *"BRP_leader"*
      - Hero Recruit Message: **no**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"leader_hugh_borg"* is set
    - Remember this globally as target *"brp_leader_hugh_borg"*
    - Remember this globally as target *"foundedBRP"*
  - Assign leader: Target "brp leader hugh borg"
- Set country flag *"BRP_member"*
- Trigger event [STH_agency.112](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) after 7 days (random delay up to 3 days)

## Triggered By (1)

Events that fire this event:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) (`STH_agency.101`) - via option 1 "Start the Project."

## Triggers (1)

Events this event fires:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`)
- depth 4: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) (`STH_agency.101`)
- depth 5: [`STH_agency.110`](https://www.stnewhorizons.org/ai/events/STH_agency.110.md) <- **this event**

## Flags set by this event

`borg_reclamation_project`, `BRP_leader`, `BRP_member`, `foundedBRP`, `leader_hugh_borg`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
