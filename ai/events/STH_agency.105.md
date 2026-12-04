# STH_agency.105

- **Type:** Event
- **ID:** `STH_agency.105`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.105](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_agency_events.txt`

## Trigger Conditions

The event can only fire if:

- Target "borg reclamation project" exists
- Country flag *"BRP_member"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name:
  - Skill:
  - **Traits:**
    - Trait: Spark of Genius
- **The newly created leader:**
  - Set Secondment Flags: **yes**
  - Set leader flag *"BRP_Loaned_From:@root"*
  - Set leader flag *"BRP_exchange"*
  - Remember this as target *"loanToBRPLeader"*
  - **Randomly choose one of:**
    - **20:**
      - Gain trait: **Expertise: Synthetics**
    - **20:**
      - Gain trait: **Expertise: Computing**
    - **20:**
      - Gain trait: **Expertise: Propulsion**
    - **20:**
      - Gain trait: **Expertise: Particles**
    - **15:**
      - Gain trait: **Expertise: Field Manipulation**
    - **5:**
      - Gain trait: **Heroic Engineer**
- **Target "interspecies medical exchange":**
  - **Clone a leader:**
    - Class: Scientist
    - **Target:** event_target:loanToBRPLeader
    - **Effect:**
      - **Target "loanToBRPLeader":**
        - **Kill leader:**
          - Show Notification: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.104.md) (`STH_agency.104`) - via option 1 "Join the project."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`)
- depth 4: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) (`STH_agency.101`)
- depth 5: [`STH_agency.110`](https://www.stnewhorizons.org/ai/events/STH_agency.110.md)
- depth 6: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`)
- depth 7: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.104.md) (`STH_agency.104`)
- depth 8: [`STH_agency.105`](https://www.stnewhorizons.org/ai/events/STH_agency.105.md) <- **this event**

## Flags set by this event

`BRP_exchange`, `BRP_Loaned_From:@root`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
