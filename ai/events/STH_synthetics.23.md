# Sirena under attack

- **Type:** Event
- **ID:** `STH_synthetics.23`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.23](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Sirena under attack (text key `STH_synthetics.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_freecloudBattle` ([image](https://www.stnewhorizons.org/pictures/freecloudBattle.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

Sir! There is another vessel entering the battle, a small fleet of attack ships under the jurisdiction of the Fenris Rangers - an independent group of peacekeepers who try to maintain a semblance of law and order in the wake of the damage done as a result of the incident with the Romulan Sun. Many call them vigilanties, but they are attracting more and more influential figures from across the galaxy.

The fleet leader is hailing us, claiming to be former Borg drone Seven of Nine they are offering assistance claiming that we have aligned goals and that 'resistance would be futile and pointless'.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"freecloudBattle_1"*
- Set country flag *"fenris_leader_seven"*
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Seven Of Nine
  - Gender: Female
  - +35 Set Age
  - +3 Skill
  - Custom Description: As a young girl Annika Hanson was captured and assimilated by the Borg, following her liberation she has become a strong-willed and brilliant individual.
  - **Traits:**
    - Trait: Ex-Borg
  - **Effect:**
    - Set leader flag *"sevenofnine"*
    - Change Leader Portrait: CharSevenofNine 03
    - Change Background Job: Ex Borg
- **The newly created leader:**
  - Remember this as target *"synthetics_sevenofnine"*
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set Leader: Event Target:Synthetics Sevenofnine
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Freecloud Loc

## Options (1)

1. Thank you Seven.

## Option 1 of 1: Thank you Seven.

Button text key: `STH_synthetics.23.a`

## Triggered By (1)

Events that fire this event:

- [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.22.md) (`STH_synthetics.22`) - via option 1 "Red Alert!"

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`)
- depth 1: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.22.md) (`STH_synthetics.22`)
- depth 2: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.23.md) (`STH_synthetics.23`) <- **this event**
- depth 2: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.24.md) (`STH_synthetics.24`)
- depth 2: [\[admonition_scientist_exile_2.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_synthetics.21.md) (`STH_synthetics.21`)

## Flags set by this event

`fenris_leader_seven`, `freecloudBattle_1`, `freecloudBattle_fenris`, `sevenofnine`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
