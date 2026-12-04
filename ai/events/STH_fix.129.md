# STH_fix.129

- **Type:** Event
- **ID:** `STH_fix.129`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.129](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.129)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Trigger Conditions

The event can only fire if:

- Ship class is **Colony Ship** OR Ship class is **Science Ship** OR Ship class is **Transport Ship** OR Ship class is **Construction Ship** OR Ship class is **Military Ship**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Ship Slowdown"**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
