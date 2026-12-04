# STH_performance.3

- **Type:** Event
- **ID:** `STH_performance.3`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.3](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any country where:**
    - Country type is **Fail text**
    - Has Established Contact: Root
    - Has policy: *"unrestricted_wars"* OR Has policy: *"ideological_wars"*
    - **None of these:**
      - Has **Gestalt Consciousness** ethic
      - Has **Ancient Machine Consciousness** ethic
      - Is In Federation With: Root
    - **Any one of:**
      - **All of:**
        - Is Xenophile
        - **The root scope:**
          - Is not Xenophile
      - **All of:**
        - Is Xenophobe
        - **The root scope:**
          - Is not Xenophobe
      - **All of:**
        - Is Authoritarian
        - **The root scope:**
          - Is not Authoritarian
      - **All of:**
        - Is Egalitarian
        - **The root scope:**
          - Is not Egalitarian
      - **All of:**
        - Is Spiritualist
        - **The root scope:**
          - Is not Spiritualist
      - **All of:**
        - Is Materialist
        - **The root scope:**
          - Is not Materialist
      - **All of:**
        - Is Militarist
        - **The root scope:**
          - Is not Militarist
      - **All of:**
        - Is Pacifist
        - **The root scope:**
          - Is not Pacifist
    - **Not:** Is Overlord To: Root
    - **Any one of:**
      - Is independent
      - **The overlord:**
        - **Not:** Is the same as The root scope
- **Then do:**
  - Set country flag *"perf_cb_ideology"*
- **Otherwise:**
  - Remove country flag *"perf_cb_ideology"*

## Flags set by this event

`perf_cb_ideology`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
