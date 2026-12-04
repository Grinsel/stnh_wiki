# Purity: Government Reformation?

- **Type:** Event
- **ID:** `bio.170`
- **Listed in:** [Events > bio](https://www.stnewhorizons.org/ai/events/groups/bio.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=bio&selectedEvent=bio.170](https://www.stnewhorizons.org/events.html?namespace=bio&selectedEvent=bio.170)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `bio` (faction: generic, category: misc, 5 events)
- **Title:** Purity: Government Reformation? (text key `bio.170.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_genetic_modification` ([image](https://www.stnewhorizons.org/pictures/genetic_modification.webp))
- **Source file:** `biogenesis_events.txt`

## Description

Our species stands on the edge of its next grand frontier. We must now make a choice.

Will we embrace our destiny, purifying our genetic lineage to elevate our civilization to new heights of genetic excellence? Or will we retain the lessons of our past and continue in our current, unrefined form?

## Options (2)

1. Embrace purity and advance to new heights!
2. We need not change the ways we govern ourselves.

## Option 1 of 2: Embrace purity and advance to new heights!

Button text key: `bio.170.a`

**Tooltip:** *Changes Authority:\[GetPurityAuthority\]* (key `bio.170.a.tt`)

### Effects

- **The owner:**
  - ***Behind the scenes:***
    - Set country flag *"bio_purity"*
    - Advanced Authority Refresh: **yes**
- ***Behind the scenes:***
  - **If the following is true:**
    - Is Imperial Authority: **yes**
  - **Then do:**
    - **For every owned leader:**
      - **Where:**
        - Is the same species as The root scope -> Ruler
      - Gain trait: **\[triggered_imperial_name\]**
    - **Every Pool Leader:**
      - **Where:**
        - Is the same species as The root scope -> Ruler
      - Gain trait: **\[triggered_imperial_name\]**
  - **Otherwise, if:**
    - Is not a Hive Mind
    - Is not a Megacorp
  - **Then do:**
    - **For every owned leader:**
      - **Where:**
        - **The species:**
          - Is Robotic Species: **no**
        - **Not:** Has trait **Genetic Purist**
      - **Give Trait No Notify Ignore Autocracy Restriction:**
        - TRAIT: Genetic Purist
    - **Every Pool Leader:**
      - **Where:**
        - **The species:**
          - Is Robotic Species: **no**
        - **Not:** Has trait **Genetic Purist**
      - **Give Trait No Notify Ignore Autocracy Restriction:**
        - TRAIT: Genetic Purist

### Flags set

`bio_purity`

## Option 2 of 2: We need not change the ways we govern ourselves.

Button text key: `bio.170.b`

## Flags set by this event

`bio_purity`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
