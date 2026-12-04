# STH_fix.259

- **Type:** Event
- **ID:** `STH_fix.259`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.259](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.259)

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

- Country flag *"alpha_beta_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - **Not:** Is the same as The root scope
    - Country flag *"delta_empire"* is set
    - Has communications with The root scope
  - Remember this as target *"sth_fix_delta_contact_target"*
  - Remove Communications: Root
  - **The root scope:**
    - Remove Communications: Event Target:Sth Fix Delta Contact Target

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
