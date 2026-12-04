# STH_fix.285

- **Type:** Event
- **ID:** `STH_fix.285`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.285](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.285)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_fixes.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - **Any one of:**
      - Country flag *"the_borg_collective"* is set
      - Country flag *"unimatrix_zero"* is set
      - Country flag *"borg_cooperative"* is set
      - Country flag *"united_human_remnant"* is set
      - Country flag *"united_earth"* is set
      - Country flag *"terran_empire"* is set
      - Country flag *"terra_prime"* is set
      - Country flag *"confederacy_of_earth"* is set
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"klingon_empire"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"romulan_free_state"* is set
      - Country flag *"romulan_republic"* is set
  - Set country flag *"sth_has_unique_ship_techs"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`sth_has_unique_ship_techs`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
