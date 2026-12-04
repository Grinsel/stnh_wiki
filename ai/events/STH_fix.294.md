# STH_fix.294

- **Type:** Event
- **ID:** `STH_fix.294`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.294](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.294)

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

- Is player-controlled
- **Not:** Global flag *"stnh_native_leadership_citizenship_migration_done"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"stnh_native_leadership_citizenship_migration_done"*
- **For every country:**
  - **Where:**
    - Is AI-controlled
    - Country flag *"kzinti_empire"* is set OR Country flag *"tzenkethi_coalition"* is set OR Country flag *"bajoran_republic"* is set
  - **Every Owned Species:**
    - **Where:**
      - **Not:** Is the same species as The previous scope
      - **Has Citizenship Type:**
        - Type: Full Citizenship
        - Empire: Prev
    - **Set Citizenship Type:**
      - Type: Residence
      - Empire: Prev
      - Cooldown: **no**
- *Log: "STH_fix.294: normalized foreign citizenship for strict native-leadership AI empires"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`stnh_native_leadership_citizenship_migration_done`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
