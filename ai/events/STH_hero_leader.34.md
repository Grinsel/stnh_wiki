# Synthetic expert recruited from the Daystrom Institute

- **Type:** Event
- **ID:** `STH_hero_leader.34`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.34](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Synthetic expert recruited from the Daystrom Institute (text key `STH_hero_leader.34.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

Bruce Maddox has had a chequered past: once a promising scientist in the field of cybernetics, his objection to giving Androids the status of living beings was well known within the scientific community. Since that point he has come to revere the work of Soong and Graves and can now be considered a leading mind in the field of positronic research.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Bruce Maddox
  - Gender: Male
  - +40 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Medical Consultant
    - Trait: Expertise: Synthetics
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"brucemaddox"*
    - Set leader flag *"brucemaddox"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: Dr Maddox
- **The newly created leader:**
  - Remember this globally as target *"admonition_scientist_exile_2"*
- **Create a new fleet:**
  - **Effect:**
    - Transfer ownership to: The root scope -> The owner
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Science Ship
      - Graphical Culture: Root
    - Set Location: Root.Capital Scope
    - Set Leader: Last Created Leader

### Flags set

`brucemaddox`

## Triggered By (1)

Events that fire this event:

- [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Synthetic expert recruited from the Daystrom Institute](https://www.stnewhorizons.org/ai/events/STH_hero_leader.34.md) (`STH_hero_leader.34`) <- **this event**

## Flags set by this event

`brucemaddox`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
