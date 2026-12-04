# A new Regime

- **Type:** Event
- **ID:** `STH_occupation_situation.25`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.25](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** A new Regime (text key `STH_occupation_situation.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Greetings Bajorans and greetings from your friends on Cardassia, as part of our continued friendship we have decided that it would be in your best interests if we helped provide you with a new stable government and leadership.

From this moment onwards the Bajoran Republic will be run by the newly created 'Bajoran Occupational Government' and together we will build a better future for our people.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is Bajoran Prefect: **yes**
    - Remember this as target *"bajoran_occupation_prefect"*
    - +150 Add Experience
- **Create a new leader:**
  - Class: Official
  - Species: Event Target:BajoranSpecies
  - Name: Kubus Oak
  - Gender: Male
  - +35 Set Age
  - +3 Skill
  - Randomize Traits: **yes**
  - Background Planet: Event Target:BajorPlanet
  - **Traits:**
    - Trait: Corrupt
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"kubusoak"*
    - Change Background Job: Senior Ambassador
    - Remember this globally as target *"kubusoak"*

## Options (1)

1. The Occupation Continues.

## Option 1 of 1: The Occupation Continues.

Button text key: `STH_occupation_situation.25.a`

### Effects

- Rename to **"Bajoran Occupational Government"**
- Apply modifier **"Puppet State"** for 5000 days
- Assign leader: Target "kubusoak"
- **Target "cardassian union":**
  - Trigger event [STH_occupation_situation.26](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.26.md) after 4 days (random delay up to 2 days)

### Triggers events

- [Greetings from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.26.md) (`STH_occupation_situation.26`)

## Triggered By (1)

Events that fire this event:

- [A puppet state](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.24.md) (`STH_occupation_situation.24`) - via option 1 "Replace the leadership."

## Triggers (1)

Events this event fires:

- [Greetings from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.26.md) (`STH_occupation_situation.26`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A puppet state](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.24.md) (`STH_occupation_situation.24`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A puppet state](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.24.md) (`STH_occupation_situation.24`)
- depth 1: [A new Regime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.25.md) (`STH_occupation_situation.25`) <- **this event**
- depth 2: [Greetings from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.26.md) (`STH_occupation_situation.26`)

## Flags set by this event

`kubusoak`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
