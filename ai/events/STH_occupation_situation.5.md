# Invitation to join Cardassia

- **Type:** Event
- **ID:** `STH_occupation_situation.5`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.5](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Invitation to join Cardassia (text key `STH_occupation_situation.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `cardassian_room` ([image](https://www.stnewhorizons.org/pictures/cardassian_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The audacity of the Bajoran government! They have reject our gracious offer. For their own good we have no choice but to provide our protection we must take what is ours by force.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Remember this as target *"cardassian_contact"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Remember this as target *"bajoran_contact"*

## Options (3)

1. What if we say no?
2. Bajor will never submit to Cardassia.
3. We accept your offer.

## Option 1 of 3: What if we say no?

Button text key: `STH_occupation_situation.5.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We would strongly recommend that you do not reject out very generous offer.

## Option 2 of 3: Bajor will never submit to Cardassia.

Button text key: `STH_occupation_situation.5.b`

### Effects

- **Response text:** Welcome to the great Cardassian Union.
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Bajor
  - **The planet:**
    - Set Carrier Flag: Occupation Target
  - Remember this as target *"occupation_target"*
- Apply opinion modifier *"opinion_occupation_target"* towards Target "cardassian union"
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Set country flag *"world_occupier"*
  - Apply opinion modifier *"opinion_cardassians_disdain"* towards Target "bajor occupation country"
  - Trigger event [STH_occupation_situation.5](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) after 3 days
  - **Add Casus Belli:**
    - Type: Cb Occupation
    - Who: Event Target:Bajoran Republic
    - `days = 600`
- **For every country:**
  - **Where:**
    - Has communications with Target "cardassian union"
    - **Not:** Is the same as Target "cardassian union"
  - Trigger event [STH_occupation_situation.10](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.10.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 80`

### Triggers events

- [Invitation to join Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) (`STH_occupation_situation.5`)
- [Cardassia wishes to annex Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.10.md) (`STH_occupation_situation.10`)

### Flags set

`world_occupier`

## Option 3 of 3: We accept your offer.

Button text key: `STH_occupation_situation.5.c`

### Effects

- Set country flag *"occupation_target"*
- **Response text:** STH Occupation Situation.5.C.Response
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - **Set Subject Of:**
    - Preset: Cardassian Annexation
    - Who: Event Target:Cardassian Union

### Flags set

`occupation_target`

## Triggered By (2)

Events that fire this event:

- [Resources low on Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.4.md) (`STH_occupation_situation.4`) - via option 1 "Target Bajor."
- [Invitation to join Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) (`STH_occupation_situation.5`) - via option 2 "Bajor will never submit to Cardassia."

## Triggers (2)

Events this event fires:

- [Invitation to join Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) (`STH_occupation_situation.5`) - from option 2
- [Cardassia wishes to annex Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.10.md) (`STH_occupation_situation.10`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Starvation strikes Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.1.md) (`STH_occupation_situation.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Starvation strikes Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.1.md) (`STH_occupation_situation.1`)
- depth 1: [Resources low on Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.4.md) (`STH_occupation_situation.4`)
- depth 2: [Cardassia wishes to annex Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.10.md) (`STH_occupation_situation.10`)
- depth 2: [Invitation to join Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.5.md) (`STH_occupation_situation.5`) <- **this event**

## Flags set by this event

`occupation_target`, `world_occupier`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
