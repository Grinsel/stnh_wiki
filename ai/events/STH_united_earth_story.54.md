# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.54`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.54](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.54)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.54.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseXindiShips1` ([image](https://www.stnewhorizons.org/pictures/expanseXindiShips1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Convinced that the attack on \[Root.Capital.GetName\] is unjust, a pair of Xindi-Primate and Arboreal vessels enter the system broadcasting their intent to help disable the weapon and prevent catastrophe on \[Root.Capital.GetName\].

## Trigger Conditions

The event can only fire if:

- Country flag *"expanseDegraPersuaded"* is set
- Country flag *"expanseGralikTalked"* is set

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_united_earth_story.54.a`

### Effects

- ***Behind the scenes:***
  - **Create a new fleet:**
    - Name: Xindi Primate Fleet
    - **Settings:**
      - Can Upgrade: **no**
      - Can Change Composition: **no**
      - Can Change Leader: **no**
  - **The newly created fleet:**
    - Transfer ownership to: The root scope
    - **Create a new ship:**
      - Name: Xindi Primate Escort
      - Design: Xindi Primate Escort
      - Graphical Culture: Xindi 01
      - Prefix: **no**
    - **The newly created ship:**
      - Set ship flag *"Xindi_Primate_Escort"*
    - **Set Location:**
      - **Target:** Root.capital_scope
      - +400 Distance
      - Angle:
  - **Create a new fleet:**
    - Name: Xindi Arboreal Fleet
    - **Settings:**
      - Can Upgrade: **no**
      - Can Change Composition: **no**
      - Can Change Leader: **no**
  - **The newly created fleet:**
    - Transfer ownership to: The root scope
    - **Create a new ship:**
      - Name: Xindi Arboreal Escort
      - Design: Xindi Arboreal Escort
      - Graphical Culture: Xindi 01
      - Prefix: **no**
    - **Create a new ship:**
      - Name: Xindi Arboreal Escort
      - Design: Xindi Arboreal Escort
      - Graphical Culture: Xindi 01
      - Prefix: **no**
    - **Create a new ship:**
      - Name: Xindi Arboreal Escort
      - Design: Xindi Arboreal Escort
      - Graphical Culture: Xindi 01
      - Prefix: **no**
    - **The newly created ship:**
      - Set ship flag *"Xindi_Arboreal_Escort"*
    - **Set Location:**
      - **Target:** Root.capital_scope
      - +400 Distance
      - Angle:

### Flags set

`Xindi_Arboreal_Escort`, `Xindi_Primate_Escort`

## Flags set by this event

`Xindi_Arboreal_Escort`, `Xindi_Primate_Escort`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
