# Cloning: Government Reformation?

- **Type:** Event
- **ID:** `bio.175`
- **Listed in:** [Events > bio](https://www.stnewhorizons.org/ai/events/groups/bio.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=bio&selectedEvent=bio.175](https://www.stnewhorizons.org/events.html?namespace=bio&selectedEvent=bio.175)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `bio` (faction: generic, category: misc, 5 events)
- **Title:** Cloning: Government Reformation? (text key `bio.175.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_genetic_modification` ([image](https://www.stnewhorizons.org/pictures/genetic_modification.webp))
- **Source file:** `biogenesis_events.txt`

## Description

Our species has arrived at a crucial moment. A decision must be made.

Shall we embrace our destiny by harnessing the power of cloning, irrevocably transforming ourselves into a civilization of replicated perfection? Or shall we absorb the lessons of our journey so far and persist in our needless differentiation?

## Options (2)

1. We embrace cloning as a vital part of our future.
2. We need not change the ways we govern ourselves.

## Option 1 of 2: We embrace cloning as a vital part of our future.

Button text key: `bio.175.a`

**Tooltip:** *Changes Authority:\[GetCloningAuthority\] All eligible Leaders gain the Backup Clone trait* (key `bio.175.a.tt`)

### Effects

- **If the following is true:**
  - **The owner:**
    - Has Cloning Biochemical Composure Tradition: **yes**
- **Then do:**
  - *\['concept_cloning_biochemical_composure'\] is replaced with \['concept_cloning_biochemical_composure_clones'\]*
- **The owner:**
  - ***Behind the scenes:***
    - Set country flag *"bio_cloning"*
    - Advanced Authority Refresh: **yes**
    - Give Backup Clones Effect: **yes**

### Flags set

`bio_cloning`

## Option 2 of 2: We need not change the ways we govern ourselves.

Button text key: `bio.175.b`

## Flags set by this event

`bio_cloning`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
