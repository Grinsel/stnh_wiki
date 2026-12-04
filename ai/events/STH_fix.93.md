# STH_fix.93

- **Type:** Event
- **ID:** `STH_fix.93`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.93](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.93)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"houseCountry:@event_target:klingon_empire"*
  - Gain 100 intel on Target "klingon empire"

## Flags set by this event

`houseCountry:@event_target:klingon_empire`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
