# STH_hero_ship_design.400

- **Type:** Event
- **ID:** `STH_hero_ship_design.400`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.400](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.400)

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
  - Ship size is **Exploratory Starship I**
  - Ship size is **Exploratory Starship II**
  - Ship size is **Exploratory Starship III**
  - Ship size is **Exploratory Starship IV**
  - Ship size is **Exploratory Starship V**
  - Ship size is **Exploratory Starship VI**
  - Ship size is **Long-Range Prototype**
  - Ship size is **Automated Starship**
  - Ship size is **Military Explorer I**
  - Ship size is **Military Explorer II**
  - Ship size is **Military Explorer III**
  - Ship size is **Stealth Explorer I**
  - Ship size is **Stealth Explorer II**
  - Ship size is **Stealth Explorer III**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Fleet Stance: Passive
  - Set fleet flag *"sth_exploratory_starship_passive_stance_set"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_built`

## Flags set by this event

`sth_exploratory_starship_passive_stance_set`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
