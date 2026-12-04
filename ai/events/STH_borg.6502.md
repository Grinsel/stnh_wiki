# City Harvest Successful

- **Type:** Event
- **ID:** `STH_borg.6502`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6502](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6502)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** City Harvest Successful (text key `STH_borg.6502.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgAssimilation1` ([image](https://www.stnewhorizons.org/pictures/borgAssimilation1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Bombardment and extraction operation, successful. Collective Tactical vessel has now harvested enough material from the planet designated \[borg_scope_location.GetName\] to construct a new Borg tactical asset, based on the size of the planetary harvest, a new vessel is available to command.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The source exists
- **Then do:**
  - **The source:**
    - Remember this as target *"borg_scope_location"*
- **Otherwise:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Borg Scope Location
    - Remember this as target *"borg_scope_location"*

## Options (1)

1. Resistance is futile.

## Option 1 of 1: Resistance is futile.

Button text key: `STH_borg.6502.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
