# Cardassia withdraws from Bajor

- **Type:** Event
- **ID:** `STH_occupation_situation.108`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.108](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Cardassia withdraws from Bajor (text key `STH_occupation_situation.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

In a shock decision we have been notified by the Cardassian civilian government that their 'assistance' and 'friendship 'will no longer be offered to the Bajoran people. Their forces have begun to evacuate, destroying any and all equipment that they can get their hands on, including vast the vast fields of the Dahkur Province and the slaughter at Gallitep. The former ore-processing station Terok Nor now belongs to us despite the massive damage done to it as the Cardassians left.

## Trigger Conditions

The event can only fire if:

- Bajoran Under Cardassian Occupation: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Sth Bajoran Occupation Release Cleanup: **yes**
- **Random Subject:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - **Set Subject Of:**
    - Who: None
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Rename to **"Bajoran Provisional Government"**
  - Trigger event [STH_occupation_situation.111](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.111.md) after 1200 days
  - **Create a new leader:**
    - Class: Official
    - Name: Kalem Apren
    - Species: Event Target:BajoranSpecies
    - Gender: Male
    - +60 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Army Veteran
      - Trait: Agrarian Upbringing
      - Trait: Resistance Fighter
    - **Effect:**
      - Set leader flag *"kalemapren"*
      - Set leader flag *"stnh_hero_leader"*
      - Remember this as target *"bajoran_leader_temp"*
  - Assign leader: Target "bajoran leader temp"

## Options (1)

1. Withdraw from Bajor.

## Option 1 of 1: Withdraw from Bajor.

Button text key: `STH_occupation_situation.108.a`

### Effects

- **For every country:**
  - **Where:**
    - Has communications with Target "cardassian union"
    - **None of these:**
      - Is the same as Target "bajoran republic"
      - Country flag *"cardassian_union"* is set
  - Trigger event [STH_occupation_situation.109](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.109.md) after 1 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Remove country flag *"world_occupier"*
  - Trigger event [STH_occupation_situation.110](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.110.md) after 3 days
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remove planet flag *"occupation_target"*
  - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
  - Remove modifier **"Occupation"**
  - Apply modifier **"Liberation Fever"** for 1000 days
  - +35 Add Planet Devastation

### Triggers events

- [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.109.md) (`STH_occupation_situation.109`)
- [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.110.md) (`STH_occupation_situation.110`)

## Triggered By (1)

Events that fire this event:

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`) - via option 2 "Bajor is no longer worth the effort."

## Triggers (3)

Events this event fires:

- [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.109.md) (`STH_occupation_situation.109`) - from option 1
- [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.110.md) (`STH_occupation_situation.110`) - from option 1
- [`STH_occupation_situation.111`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.111.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- depth 2: [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.108.md) (`STH_occupation_situation.108`) <- **this event**

## Flags set by this event

`kalemapren`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
