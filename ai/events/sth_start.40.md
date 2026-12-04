# Warning! Non-Alpha/Beta Quadrant race selected!

- **Type:** Event
- **ID:** `sth_start.40`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.40](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** Warning! Non-Alpha/Beta Quadrant race selected! (text key `sth_start.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `STH_start.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

You have selected a race that is not placed in the Alpha/Beta quadrant map. This is not supported and may lead to buggy situations.

If you wish to know which races are located in the Alpha and Beta Quadrants, either choose one of the blue or red empires from the empire selection screen or open the in-game ST:NH Wiki by pressing the '?' icon at the bottom of the UI.

If you would prefer to continue to play as this race, we strongly advise you to start a new game either using the main galaxy maps or full quadrant maps.

Alternatively you may proceed at your own risk.

**Condition** (this text is used if):

- Sth Alphabeta Maps: **yes**
- **Not:** Country flag *"alpha_beta_empire"* is set

## Description variant 2 of 4

You have selected a race that is not placed in the Delta Quadrant map. This is not supported and may lead to buggy situations.

If you wish to know which races are located in the Delta Quadrant, either choose the Borg or one of the other green empires on the selection screen, or open the in-game ST:NH Wiki by pressing the '?' icon at the bottom of the UI.

If you would prefer to continue to play as this race, we strongly advise you to start a new game either using the main galaxy maps or full quadrant maps.

Alternatively you may proceed at your own risk.

**Condition** (this text is used if):

- Sth Delta Maps: **yes**
- **Not:** Country flag *"delta_empire"* is set

## Description variant 3 of 4

You have selected a race that is not placed in the Gamma Quadrant map. This is not supported and may lead to buggy situations.

If you wish to know which races are located in the Gamma Quadrant, either choose the Dominion or one of the other purple empires on the selection screen, or open the in-game ST:NH Wiki by pressing the '?' icon at the bottom of the UI.

If you would prefer to continue to play as this race, we strongly advise you to start a new game either using the main galaxy maps or full quadrant maps.

Alternatively you may proceed at your own risk.

**Condition** (this text is used if):

- Sth Gamma Maps: **yes**
- **Not:** Country flag *"gamma_empire"* is set

## Description variant 4 of 4

You have selected a minor race that is not placed in the 900 star Milky Way map.

This is not supported and may lead to buggy situations.

Proceed at your own risk.

**Condition** (this text is used if):

- Sth Medium Galaxy Maps: **yes**
- **Not:** Country flag *"sth_medium_galaxy"* is set

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Any one of:**
  - **All of:**
    - Sth Alphabeta Maps: **yes**
    - **Not:** Country flag *"alpha_beta_empire"* is set
  - **All of:**
    - Sth Delta Maps: **yes**
    - **Not:** Country flag *"delta_empire"* is set
  - **All of:**
    - Sth Gamma Maps: **yes**
    - **Not:** Country flag *"gamma_empire"* is set
  - **All of:**
    - Sth Medium Galaxy Maps: **yes**
    - **Not:** Country flag *"sth_medium_galaxy"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_start.5.b`

**Tooltip:** *Game may still be playable, but some bugs could occur. Your start location is unoptimised and random.* (key `sth_start.5.b.tooltip`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
