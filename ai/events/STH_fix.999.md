# STH_fix.999

- **Type:** Event
- **ID:** `STH_fix.999`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.999](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.999)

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

- Is AI-controlled
- The source exists
- The source's source exists
- The source (3rd level) exists
- **The source:**
  - Is AI-controlled
- **None of the following:**
  - **For any war where:**
    - **Any War Participant:**
      - Is player-controlled
- **The source:**
  - **None of the following:**
    - **For any war where:**
      - **Any War Participant:**
        - Is player-controlled
- **Any one of:**
  - **The source's source:**
    - **For any owned ship where:**
      - Has Cloak 1: OR Has Cloak 2: OR Has Cloak 3:
  - **The source (3rd level):**
    - **For any owned ship where:**
      - Has Cloak 1: OR Has Cloak 2: OR Has Cloak 3:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source (3rd level):**
    - **For any owned ship where:**
      - Has Cloak 1: OR Has Cloak 2: OR Has Cloak 3:
- **Then do:**
  - **The source's source:**
    - Apply modifier **"Cloak Detection"** for 30 days
- **If the following is true:**
  - **The source's source:**
    - **For any owned ship where:**
      - Has Cloak 1: OR Has Cloak 2: OR Has Cloak 3:
- **Then do:**
  - **The source (3rd level):**
    - Apply modifier **"Cloak Detection"** for 30 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_battle`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
