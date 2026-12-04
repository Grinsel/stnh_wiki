# STH_fix.140

- **Type:** Event
- **ID:** `STH_fix.140`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.140](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.140)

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

- **For any war where:**
  - **None of the following:**
    - **Any War Participant:**
      - Is player-controlled
  - **Any one of:**
    - Attacker War Exhaustion: more than 0.99
    - Defender War Exhaustion: more than 0.99

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random War:**
  - **Where:**
    - **Any one of:**
      - Attacker War Exhaustion: more than 0.99
      - Defender War Exhaustion: more than 0.99
    - **None of the following:**
      - **Any War Participant:**
        - Is player-controlled
  - *Log: "\[This.GetName\] - War ended 100% exhaustion"*
  - End War Effect: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
