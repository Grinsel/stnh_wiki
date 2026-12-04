# STH_hero_ship_design.4

- **Type:** Event
- **ID:** `STH_hero_ship_design.4`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.4](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship_design` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_ship_design.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **Any one of:**
  - Ship size is **Exploratory Starship**
  - Ship size is **Exploratory Starship II**
  - Ship size is **Exploratory Starship III**
  - Ship size is **Exploratory Starship IV**
  - Ship size is **Exploratory Starship V**
  - Ship size is **Exploratory Starship VI**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"hero_ship"*
- **The fleet:**
  - Set fleet flag *"flag_ship"*
- **If the following is true:**
  - Ship size is **Exploratory Starship**
- **Then do:**
  - **The fleet:**
    - Set fleet flag *"flag_ship_nx"*
- **If the following is true:**
  - Ship size is **Exploratory Starship II**
- **Then do:**
  - **The fleet:**
    - Set fleet flag *"flag_ship_constitution"*
- **If the following is true:**
  - Ship size is **Exploratory Starship III**
- **Then do:**
  - **The fleet:**
    - Set fleet flag *"flag_ship_excelsior"*
- **If the following is true:**
  - Ship size is **Exploratory Starship IV**
- **Then do:**
  - **The fleet:**
    - Set fleet flag *"flag_ship_ambassador"*
- **If the following is true:**
  - Ship size is **Exploratory Starship V**
- **Then do:**
  - **The fleet:**
    - Set fleet flag *"flag_ship_galaxy"*
- **If the following is true:**
  - Ship size is **Exploratory Starship VI**
- **Then do:**
  - **The fleet:**
    - Set fleet flag *"flag_ship_sovereign"*
- **The owner:**
  - Set country flag *"flag_ship_owned"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_built`

## Flags set by this event

`flag_ship`, `flag_ship_ambassador`, `flag_ship_constitution`, `flag_ship_excelsior`, `flag_ship_galaxy`, `flag_ship_nx`, `flag_ship_owned`, `flag_ship_sovereign`, `hero_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
