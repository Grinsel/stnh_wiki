# Cloning Opportunities

- **Type:** Event
- **ID:** `STH_dominion_flavour.100`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.100](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Cloning Opportunities (text key `STH_dominion_flavour.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

It seems that the genetic templates to gestate new Vorta clones have been lost along with the last population units of the species.

Some hope remains however, as data storage units on \[projectPlanet.GetName\] may hold older but still serviceable DNA fragments, which, if confirmed, would allow the recreation of the species.

**Condition** (this text is used if):

- **None of these:**
  - **Any Owned Pop Species:**
    - Species class is **Gene-Engineered**
- **Any Owned Pop Species:**
  - Species class is **Gene-Engineered**

## Description variant 2 of 3

It seems that the genetic templates to gestate new Jem'Hadar clones have been lost along with the last population units of the species.

Some hope remains however, as data storage units on \[projectPlanet.GetName\] may hold older but still serviceable DNA fragments, which, if confirmed, would allow the recreation of the species.

**Condition** (this text is used if):

- **None of these:**
  - **Any Owned Pop Species:**
    - Species class is **Gene-Engineered**
- **Any Owned Pop Species:**
  - Species class is **Gene-Engineered**

## Description variant 3 of 3

It seems that the genetic templates to gestate new Vorta and Jem'Hadar clones have been lost along with the last population units of the species.

Some hope remains however, as data storage units on \[projectPlanet.GetName\] may hold older but still serviceable DNA fragments, which, if confirmed, would allow the recreation of both species.

**Condition** (this text is used if):

- **None of these:**
  - **Any Owned Pop Species:**
    - Species class is **Gene-Engineered**
- **None of these:**
  - **Any Owned Pop Species:**
    - Species class is **Gene-Engineered**

## Trigger Conditions

The event can only fire if:

- Species class is **Morphogenic**
- **Any one of:**
  - **None of these:**
    - **Any Owned Pop Species:**
      - Species class is **Gene-Engineered**
    - Has Special Project: Investigate Vorta DNA fragments
  - **None of these:**
    - **Any Owned Pop Species:**
      - Species class is **Gene-Engineered**
    - Has Special Project: Investigate Jem'Hadar DNA fragments
- **For any owned planet where:**
  - Free housing: more than 1
- **Not:** Country flag *"rejectRecreateProject"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 1
  - Remember this as target *"projectPlanet"*

## Options (3)

1. Investigate Vorta DNA fragments.
2. Investigate Jem'Hadar DNA fragments.
3. Do not investigate yet.

## Option 1 of 3: Investigate Vorta DNA fragments.

Button text key: `STH_dominion_flavour.100.a`

### Requires

The option can only be picked if:

- **None of these:**
  - **Any Owned Pop Species:**
    - Species class is **Gene-Engineered**
  - Has Special Project: Investigate Vorta DNA fragments

### Shows if

The option is only shown if:

- **None of these:**
  - **Any Owned Pop Species:**
    - Species class is **Gene-Engineered**
  - Has Special Project: Investigate Vorta DNA fragments

### Effects

- **Enable special project:**
  - Name: Investigate Vorta DNA fragments
  - Owner: Root
  - Location: Event Target:ProjectPlanet

## Option 2 of 3: Investigate Jem'Hadar DNA fragments.

Button text key: `STH_dominion_flavour.100.b`

### Requires

The option can only be picked if:

- **None of these:**
  - **Any Owned Pop Species:**
    - Species class is **Gene-Engineered**
  - Has Special Project: Investigate Jem'Hadar DNA fragments

### Shows if

The option is only shown if:

- **None of these:**
  - **Any Owned Pop Species:**
    - Species class is **Gene-Engineered**
  - Has Special Project: Investigate Jem'Hadar DNA fragments

### Effects

- **Enable special project:**
  - Name: Investigate Jem'Hadar DNA fragments
  - Owner: Root
  - Location: Event Target:ProjectPlanet

## Option 3 of 3: Do not investigate yet.

Button text key: `STH_dominion_flavour.100.c`

### Effects

- Set country flag *"rejectRecreateProject"* (1800 days)

### Flags set

`rejectRecreateProject`

## Flags set by this event

`rejectRecreateProject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
