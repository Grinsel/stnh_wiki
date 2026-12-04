# nhTest.6065

- **Type:** Event
- **ID:** `nhTest.6065`
- **Listed in:** [Events > nhTest](https://www.stnewhorizons.org/ai/events/groups/nhtest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6065](https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6065)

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
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Energy Credits
    - Variable: Country Energy Revenue Var
  - *Log: "\[This.GetName\] \[This.country_energy_revenue_var\] energy revenue"*
  - Clear Variable: Country Energy Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Minerals
    - Variable: Country Mineral Revenue Var
  - *Log: "\[This.GetName\] \[This.country_mineral_revenue_var\] mineral revenue"*
  - Clear Variable: Country Mineral Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Food
    - Variable: Country Food Revenue Var
  - *Log: "\[This.GetName\] \[This.country_food_revenue_var\] food revenue"*
  - Clear Variable: Country Food Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Supplies
    - Variable: Country Consumer Goods Revenue Var
  - *Log: "\[This.GetName\] \[This.country_consumer_goods_revenue_var\] consumer goods revenue"*
  - Clear Variable: Country Consumer Goods Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Alloys
    - Variable: Country Alloys Revenue Var
  - *Log: "\[This.GetName\] \[This.country_alloys_revenue_var\] alloy revenue"*
  - Clear Variable: Country Alloys Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Unity
    - Variable: Country Unity Revenue Var
  - *Log: "\[This.GetName\] \[This.country_unity_revenue_var\] unity revenue"*
  - Clear Variable: Country Unity Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Engineering Research
    - Variable: Country Engineering Research Revenue Var
  - *Log: "\[This.GetName\] \[This.country_engineering_research_revenue_var\] engineering research revenue"*
  - Clear Variable: Country Engineering Research Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Physics Research
    - Variable: Country Physics Research Revenue Var
  - *Log: "\[This.GetName\] \[This.country_physics_research_revenue_var\] physics_research revenue"*
  - Clear Variable: Country Physics Research Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Society Research
    - Variable: Country Society Research Revenue Var
  - *Log: "\[This.GetName\] \[This.country_society_research_revenue_var\] society research revenue"*
  - Clear Variable: Country Society Research Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Dilithium
    - Variable: Country Sr Dilithium Variable Revenue Var
  - *Log: "\[This.GetName\] \[This.country_sr_dilithium_variable_revenue_var\] dilithium revenue"*
  - Clear Variable: Country Sr Dilithium Variable Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Trained Officers
    - Variable: Country Sr Crew Variable Revenue Var
  - *Log: "\[This.GetName\] \[This.country_sr_crew_variable_revenue_var\] crew revenue"*
  - Clear Variable: Country Sr Crew Variable Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Resource Revenue Compare
    - **Parameters:**
      - Resource: Influence
    - Variable: Country Influence Variable Revenue Var
  - *Log: "\[This.GetName\] \[This.country_influence_variable_revenue_var\] influence revenue"*
  - Clear Variable: Country Influence Variable Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Used Naval Capacity Integer
    - Variable: Country Used Naval Cap Integer Variable Revenue Var
  - *Log: "\[This.GetName\] \[This.country_used_naval_cap_integer_variable_revenue_var\] used naval cap"*
  - Clear Variable: Country Used Naval Cap Integer Variable Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Used Naval Capacity Percent
    - Variable: Country Used Naval Capacity Percent Variable Revenue Var
  - *Log: "\[This.GetName\] \[This.country_used_naval_capacity_percent_variable_revenue_var\] used naval cap percentage (0.0-1.0)"*
  - Clear Variable: Country Used Naval Capacity Percent Variable Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Fleet Power
    - Variable: Country Fleet Power Variable Revenue Var
  - *Log: "\[This.GetName\] \[This.country_fleet_power_variable_revenue_var\] fleet power"*
  - Clear Variable: Country Fleet Power Variable Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Count Owned Planet
    - Variable: Country Count Owned Planet Variable Revenue Var
  - *Log: "\[This.GetName\] \[This.country_count_owned_planet_variable_revenue_var\] owned planets"*
  - Clear Variable: Country Count Owned Planet Variable Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Num Researched Techs
    - Variable: Country Num Researched Techs Variable Revenue Var
  - *Log: "\[This.GetName\] \[This.country_num_researched_techs_variable_revenue_var\] researched technologies"*
  - Clear Variable: Country Num Researched Techs Variable Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Num Tradition Categories
    - Variable: Country Num Tradition Categories Variable Revenue Var
  - *Log: "\[This.GetName\] \[This.country_num_tradition_categories_variable_revenue_var\] tradition categories picked"*
  - Clear Variable: Country Num Tradition Categories Variable Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Count Owned Pop Amount
    - Variable: Country Count Owned Pop Amount Variable Revenue Var
  - *Log: "\[This.GetName\] \[This.country_count_owned_pop_amount_variable_revenue_var\] owned pops"*
  - Clear Variable: Country Count Owned Pop Amount Variable Revenue Var
  - **Export Trigger Value To Variable:**
    - Trigger: Count Subject
    - Variable: Count Subject Var
  - *Log: "\[This.GetName\] \[This.count_subject_var\] subjects"*
  - Clear Variable: Count Subject Var
  - **If the following is true:**
    - Is at war
  - **Then do:**
    - *Log: "\[This.GetName\] is at war"*
  - **If the following is true:**
    - Country flag *"the_dominion"* is set OR Country flag *"sona_command"* is set
  - **Then do:**
    - **Export Trigger Value To Variable:**
      - Trigger: Resource Revenue Compare
      - **Parameters:**
        - Resource: Ketracel White
      - Variable: Country Sr Ketracel White Revenue Var
    - *Log: "\[This.GetName\] \[This.country_sr_ketracel_white_revenue_var\] ketracel white revenue"*
    - Clear Variable: Country Sr Ketracel White Revenue Var
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - *Log: "\[This.GetName\] is human player"*
  - **If the following is true:**
    - Country flag *"major_faction"* is set
  - **Then do:**
    - *Log: "\[This.GetName\] is major_faction"*
  - **If the following is true:**
    - Country flag *"significant_power"* is set AND Is Sth Fallen Empire:
  - **Then do:**
    - *Log: "\[This.GetName\] is significant_power"*
  - **If the following is true:**
    - Is Sth Fallen Empire: **yes**
  - **Then do:**
    - *Log: "\[This.GetName\] is sth_fallen_empire"*
  - **If the following is true:**
    - **All of:**
      - Country flag *"sth_medium_country"* is set
      - **Not:** Country flag *"civic_static_empire"* is set
  - **Then do:**
    - *Log: "\[This.GetName\] is sth_medium_country"*
  - **If the following is true:**
    - **All of:**
      - Country flag *"sth_minor_country"* is set
      - **Not:** Country flag *"civic_static_empire"* is set
  - **Then do:**
    - *Log: "\[This.GetName\] is sth_minor_country"*
  - **If the following is true:**
    - Country flag *"civic_static_empire"* is set
  - **Then do:**
    - *Log: "\[This.GetName\] is static_empire"*
  - **If the following is true:**
    - Is Variable Set: Sth Game Id Number
  - **Then do:**
    - *Log: "Game id number is \[This.sth_game_id_number\]"*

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
- depth 1: [`nhTest.6063`](https://www.stnewhorizons.org/ai/events/nhTest.6063.md)
- depth 1: [`nhTest.6064`](https://www.stnewhorizons.org/ai/events/nhTest.6064.md)
- depth 1: [`nhTest.6065`](https://www.stnewhorizons.org/ai/events/nhTest.6065.md) <- **this event**
- depth 2: [`nhTest.6080`](https://www.stnewhorizons.org/ai/events/nhTest.6080.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
