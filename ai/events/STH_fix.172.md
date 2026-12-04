# STH_fix.172

- **Type:** Event
- **ID:** `STH_fix.172`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.172](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.172)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Trigger Conditions

The event can only fire if:

- **Any Owned Starbase:**
  - Has Starbase Module: Shipyard OR Has Starbase Module: Shipyard Undine OR Has Starbase Module: Shipyard Utopia

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Ship:**
  - **Where:**
    - Ship class is **Starbase**
    - **Starbase:**
      - Has Starbase Module: Shipyard OR Has Starbase Module: Shipyard Undine OR Has Starbase Module: Shipyard Utopia
    - **The fleet:**
      - **Any one of:**
        - **Not:** Fleet flag *"can_repair_ships"* is set
        - **Not:** Has active modifier **Can Repair Ships**
  - **The fleet:**
    - Set fleet flag *"can_repair_ships"*
    - Apply modifier **"Can Repair Ships"**
- **Every Owned Starbase:**
  - **Where:**
    - Has Starbase Module: Shipyard OR Has Starbase Module: Shipyard Undine OR Has Starbase Module: Shipyard Utopia
    - **The fleet:**
      - **Any one of:**
        - **Not:** Fleet flag *"can_repair_ships"* is set
        - **Not:** Has active modifier **Can Repair Ships**
  - **The fleet:**
    - Set fleet flag *"can_repair_ships"*
    - Apply modifier **"Can Repair Ships"**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`can_repair_ships`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
