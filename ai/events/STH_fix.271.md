# STH_fix.271

- **Type:** Event
- **ID:** `STH_fix.271`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.271](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.271)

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

- Country flag *"ferengi_alliance"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"significant_power"*
- Set country flag *"major_faction"*
- Remove modifier **"Challenge Mode"**
- **If the following is true:**
  - Is AI-controlled
  - Global flag *"stnh_challenge_mode_on"* is set
- **Then do:**
  - Apply modifier **"Challenge Mode"** for -1 days
- **If the following is true:**
  - **Not:** Has active modifier **Grand Nagus Contract Fleet**
- **Then do:**
  - Apply modifier **"Grand Nagus Contract Fleet"** for -1 days
- *Log: "STH FIX: Ferengi Alliance promoted to major faction and granted Grand Nagus contracts"*

## Flags set by this event

`major_faction`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
