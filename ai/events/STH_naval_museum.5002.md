# STH_naval_museum.5002

- **Type:** Event
- **ID:** `STH_naval_museum.5002`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5002](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_naval_museum_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Fleet flag *"fleet_mothballing_in_progress"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"naval_museum_diplomacy_engaged"*
- **The source:**
  - Apply modifier **"Fleet has been Mothballed"** for -1 days
  - Set fleet flag *"fleet_has_been_mothballed"*
  - ***Behind the scenes:***
    - Remove fleet flag *"fleet_mothballing_in_progress"*
    - Set fleet flag *"fleet_has_been_mothballed"*
  - Set Event Locked: **yes**
  - Rename to **"Mothball Fleet"**
  - **Every Owned Ship:**
    - Set Disabled: **yes**
    - **If the following is true:**
      - Has active modifier **Dedicated Named Vessel**
    - **Then do:**
      - Remove modifier **"Dedicated Named Vessel"**
    - **If the following is true:**
      - Has active modifier **TOS**
    - **Then do:**
      - Remove modifier **"TOS"**
    - **If the following is true:**
      - Has active modifier **TMP**
    - **Then do:**
      - Remove modifier **"TMP"**
    - **If the following is true:**
      - Has active modifier **TNG**
    - **Then do:**
      - Remove modifier **"TNG"**
    - **If the following is true:**
      - Has active modifier **TNG2**
    - **Then do:**
      - Remove modifier **"TNG2"**
    - Remove ship flag *"flag_ship_nx"*
    - Remove ship flag *"flag_ship_constitution"*
    - Remove ship flag *"flag_ship_excelsior"*
    - Remove ship flag *"flag_ship_ambassador"*
    - Remove ship flag *"flag_ship_galaxy"*
    - Remove ship flag *"flag_ship_sovereign"*
    - Remove ship flag *"fed_hero_ship_galaxy"*
    - Remove ship flag *"fed_hero_ship_sovereign"*
    - Remove ship flag *"hero_ship_enterprise"*
    - Remove ship flag *"hero_ship_enterpriseB"*
    - Remove ship flag *"hero_ship_enterpriseC"*
    - Remove ship flag *"hero_ship_enterpriseB"*
    - Remove ship flag *"hero_ship_enterpriseC"*
    - Remove ship flag *"hero_ship_enterpriseD"*
    - Remove ship flag *"hero_ship_enterpriseE"*
- ***Behind the scenes:***
  - **Create Message:**
    - Type: MESSAGE TYPE MOTHBALLING
    - Localization: $Y$FLEET$$! has arrived at the Navel museum ready to begin mothballing. The fleet will be out of commission until reactivated or converted into a museum ship.
    - `days = 30`
    - **Target:** root.from
    - **Variable:**
      - Type: Name
      - Localization: fleet
      - Scope: From
    - **Variable:**
      - Type: Name
      - Localization: planet
      - Scope: Fromfrom

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_auto_move_arrival`

## Flags set by this event

`fleet_has_been_mothballed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
