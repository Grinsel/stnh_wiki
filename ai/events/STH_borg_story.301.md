# STH_borg_story.301

- **Type:** Event
- **ID:** `STH_borg_story.301`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.301](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any neighboring country where:**
    - Country flag *"elaurian_auditorium"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"elaurian_auditorium"* is set
    - Remember this as target *"elaurian_auditorium"*
  - **Declare War:**
    - **Target:** event_target:elaurian_auditorium
    - Attacker War Goal: Wg Borg Assimilation
  - Remove country flag *"wg_borg_assimilation_cooldown"*

## Triggered By (1)

Events that fire this event:

- [`STH_borg_story.300`](https://www.stnewhorizons.org/ai/events/STH_borg_story.300.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_borg_story.300`](https://www.stnewhorizons.org/ai/events/STH_borg_story.300.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg_story.300`](https://www.stnewhorizons.org/ai/events/STH_borg_story.300.md)
- depth 1: [`STH_borg_story.301`](https://www.stnewhorizons.org/ai/events/STH_borg_story.301.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
