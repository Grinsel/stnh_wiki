# Borg Spatial Mapping

- **Type:** Event
- **ID:** `STH_borg.5`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.5](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Borg Spatial Mapping (text key `STH_borg.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Mapping complete. \[This.capital_scope.GetName\] astrometric nodes are now tracking all known star formations in prime galactic cluster. Ready for survey operations.

Visual display update possible.

This event provides Borg players with the option to convert the map naming scheme to a more lore-friendly one. Recommended only for experienced users in single player campaigns.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set
- Is Multiplayer: **no**
- Is player-controlled
- **None of the following:**
  - **For any country where:**
    - Is player-controlled
    - **Not:** Country flag *"the_borg_collective"* is set
  - **Any System:**
    - **None of these:**
      - Star flag *"borg_coordinates_set"* is set
      - Star flag *"fluidic_space"* is set

## Options (2)

1. Keep normal display. (Recommended)
2. We are the Borg. Names are irrelevant. Proceed.

## Option 1 of 2: Keep normal display. (Recommended)

Button text key: `STH_borg.5.no`

**Tooltip:** *Choosing this option will keep the current galaxy map display. Recommended for new players.* (key `STH_borg.5.no.tooltip`)

## Option 2 of 2: We are the Borg. Names are irrelevant. Proceed.

Button text key: `STH_borg.5.yes`

**Tooltip:** *Choosing this option will rename every solar system in the galaxy with Borg coordinates. This cannot be undone! Recommended only for experienced players.* (key `STH_borg.5.yes.tooltip`)

### Effects

- ***Behind the scenes:***
  - **For every system:**
    - **Where:**
      - **Not:** Star flag *"borg_homeworld"* is set
    - **If the following is true:**
      - Star flag *"fluidic_space"* is set
    - **Then do:**
      - Rename to **"Fluidic Space"**
    - **Otherwise:**
      - **Set Localization Number Flags:**
        - Scope: Star
        - Var Name: Unimatrix Code
        - Loc Prefix: Unimatrix
      - **Set Localization Number Flags:**
        - Scope: Star
        - Var Name: Grid Code
        - Loc Prefix: Grid
      - **Rename:**
        - Key: \[This.UnimatrixThouDigit\]\[This.UnimatrixHundDigit\]\[This.UnimatrixTensDigit\]\[This.UnimatrixOnesDigit\].\[This.GridHundDigit\]\[This.GridTensDigit\]\[This.GridOnesDigit\]
        - Variable String: \[This.UnimatrixThouDigit\]
        - Variable String: \[This.UnimatrixHundDigit\]
        - Variable String: \[This.UnimatrixTensDigit\]
        - Variable String: \[This.UnimatrixOnesDigit\]
        - Variable String: \[This.GridHundDigit\]
        - Variable String: \[This.GridTensDigit\]
        - Variable String: \[This.GridOnesDigit\]
  - Set global flag *"borg_galaxy_map"*

### Flags set

`borg_galaxy_map`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`borg_galaxy_map`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
