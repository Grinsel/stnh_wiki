# nhTest.6070

- **Type:** Event
- **ID:** `nhTest.6070`
- **Listed in:** [Events > nhTest](https://www.stnewhorizons.org/ai/events/groups/nhtest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6070](https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6070)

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

- **For every country:**
  - **Export Resource Income To Variable:**
    - Resource: Energy Credits
    - Variable: Country Energy Income Var
  - *Log: "\[This.GetName\] \[This.country_energy_income_var\] energy income"*
  - Clear Variable: Country Energy Income Var
  - **Export Resource Income To Variable:**
    - Resource: Minerals
    - Variable: Country Mineral Income Var
  - *Log: "\[This.GetName\] \[This.country_mineral_income_var\] mineral income"*
  - Clear Variable: Country Mineral Income Var
  - **Export Resource Income To Variable:**
    - Resource: Food
    - Variable: Country Food Income Var
  - *Log: "\[This.GetName\] \[This.country_food_income_var\] food income"*
  - Clear Variable: Country Food Income Var
  - **Export Resource Income To Variable:**
    - Resource: Alloys
    - Variable: Country Alloy Income Var
  - *Log: "\[This.GetName\] \[This.country_alloy_income_var\] alloy income"*
  - Clear Variable: Country Alloy Income Var
  - **Export Resource Income To Variable:**
    - Resource: Unity
    - Variable: Country Unity Income Var
  - *Log: "\[This.GetName\] \[This.country_unity_income_var\] unity income"*
  - Clear Variable: Country Unity Income Var
  - **Export Resource Income To Variable:**
    - Resource: Engineering Research
    - Variable: Country Engineering Research Income Var
  - *Log: "\[This.GetName\] \[This.country_engineering_research_income_var\] engineering income"*
  - Clear Variable: Country Engineering Research Income Var
  - **Export Resource Income To Variable:**
    - Resource: Physics Research
    - Variable: Country Physics Research Income Var
  - *Log: "\[This.GetName\] \[This.country_physics_research_income_var\] physics income"*
  - Clear Variable: Country Physics Research Income Var
  - **Export Resource Income To Variable:**
    - Resource: Society Research
    - Variable: Country Society Research Income Var
  - *Log: "\[This.GetName\] \[This.country_society_research_income_var\] society income"*
  - Clear Variable: Country Society Research Income Var

## Triggered By (2)

Events that fire this event:

- [`nhTest.6076`](https://www.stnewhorizons.org/ai/events/nhTest.6076.md) - via its own effects (not a specific option)
- [`nhTest.6081`](https://www.stnewhorizons.org/ai/events/nhTest.6081.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`nhTest.6076`](https://www.stnewhorizons.org/ai/events/nhTest.6076.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`nhTest.6076`](https://www.stnewhorizons.org/ai/events/nhTest.6076.md)
- depth 1: [`nhTest.6066`](https://www.stnewhorizons.org/ai/events/nhTest.6066.md)
- depth 1: [`nhTest.6070`](https://www.stnewhorizons.org/ai/events/nhTest.6070.md) <- **this event**
- depth 2: [`nhTest.6081`](https://www.stnewhorizons.org/ai/events/nhTest.6081.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
