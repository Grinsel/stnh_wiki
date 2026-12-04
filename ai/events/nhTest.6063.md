# nhTest.6063

- **Type:** Event
- **ID:** `nhTest.6063`
- **Listed in:** [Events > nhTest](https://www.stnewhorizons.org/ai/events/groups/nhtest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6063](https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6063)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nhTest` (faction: generic, category: misc, 28 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_test_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Global flag *"sth_tech_slowdown_on"* is set
- **Then do:**
  - *Log: "Tech slowdown mode ON"*
- **If the following is true:**
  - Global flag *"stnh_no_crisis_mode"* is set
- **Then do:**
  - *Log: "No crisis mode ON"*
- **If the following is true:**
  - Global flag *"stnh_no_events_mode"* is set
- **Then do:**
  - *Log: "No events mode ON"*
- **If the following is true:**
  - Global flag *"galactic_war_YES"* is set
- **Then do:**
  - *Log: "Canon Wars mode ON"*
- **If the following is true:**
  - Global flag *"STH_canon_mode_on"* is set
- **Then do:**
  - *Log: "Canon mode ON"*
- **If the following is true:**
  - Global flag *"sth_full_experience"* is set
- **Then do:**
  - *Log: "Increase minor to major mode ON"*
- **If the following is true:**
  - Global flag *"sth_ufp_force_on"* is set
- **Then do:**
  - *Log: "Force AI UFP formation ON"*
- **If the following is true:**
  - Global flag *"sth_normal_survey_slowdown_on"* is set
- **Then do:**
  - *Log: "Slower survey speed mode ON"*
- **If the following is true:**
  - Global flag *"sth_more_wars_mode"* is set
- **Then do:**
  - *Log: "More Wars mode ON"*
- **If the following is true:**
  - Global flag *"sth_borg_cooldown_on"* is set
- **Then do:**
  - *Log: "Borg cooldown mode ON"*
- **If the following is true:**
  - Global flag *"stnh_cosmic_storms_on"* is set
- **Then do:**
  - *Log: "Cosmic storms mode ON"*
- **If the following is true:**
  - Global flag *"sth_global_ethics_off"* is set
- **Then do:**
  - *Log: "Ethics and Factions OFF"*
- **If the following is true:**
  - Global flag *"sth_global_ethics_ai_off"* is set
- **Then do:**
  - *Log: "Ethics and Factions OFF for AI"*
- **If the following is true:**
  - Global flag *"sth_naval_cap_penalty_on"* is set
- **Then do:**
  - *Log: "Naval Cap penalty mode is ON"*
- **Otherwise:**

## Triggered By (2)

Events that fire this event:

- [`nhTest.6075`](https://www.stnewhorizons.org/ai/events/nhTest.6075.md) - via its own effects (not a specific option)
- [`nhTest.6080`](https://www.stnewhorizons.org/ai/events/nhTest.6080.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`nhTest.6075`](https://www.stnewhorizons.org/ai/events/nhTest.6075.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`nhTest.6075`](https://www.stnewhorizons.org/ai/events/nhTest.6075.md)
- depth 1: [`nhTest.6061`](https://www.stnewhorizons.org/ai/events/nhTest.6061.md)
- depth 1: [`nhTest.6062`](https://www.stnewhorizons.org/ai/events/nhTest.6062.md)
- depth 1: [`nhTest.6063`](https://www.stnewhorizons.org/ai/events/nhTest.6063.md) <- **this event**
- depth 1: [`nhTest.6064`](https://www.stnewhorizons.org/ai/events/nhTest.6064.md)
- depth 1: [`nhTest.6065`](https://www.stnewhorizons.org/ai/events/nhTest.6065.md)
- depth 2: [`nhTest.6080`](https://www.stnewhorizons.org/ai/events/nhTest.6080.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
