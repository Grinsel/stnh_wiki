# Battle of \[planet_cheron.GetName\]

- **Type:** Event
- **ID:** `STH_war_story.54`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.54](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.54)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Battle of \[planet_cheron.GetName\] (text key `STH_war_story.54.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_earth_war2` ([image](https://www.stnewhorizons.org/pictures/romulan_earth_war_2.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

The Fleet has arrived at \[planet_cheron.GetName\] \[planet_cheron_leader.GetName\] knows that victory could be key to ending this war.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"cheron_romulan_feint_executed"* is set
  - **Then do:**
    - **The owner:**
      - Set country flag *"cheron_feint_confirmed"*
      - Trigger event [STH_war_story.114](https://www.stnewhorizons.org/ai/events/STH_war_story.114.md) after 1 days
  - **Otherwise, if:**
    - Global flag *"battle_of_cheron_started"* is set
  - **Then do:**
    - **The owner:**
      - **Every Owned Ship:**
        - Remove ship flag *"ufp_cheron_task_force"*
      - **For every owned fleet:**
        - Remove fleet flag *"ufp_cheron_task_force"*
    - Set ship flag *"ufp_cheron_task_force"*
    - **The fleet:**
      - Set fleet flag *"ufp_cheron_task_force"*
    - **The owner:**
      - Trigger event [STH_war_story.136](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md) after 15 days
  - **Otherwise:**
    - Set global flag *"battle_of_cheron_started"*
    - **The owner:**
      - **Every Owned Ship:**
        - Remove ship flag *"ufp_cheron_task_force"*
      - **For every owned fleet:**
        - Remove fleet flag *"ufp_cheron_task_force"*
      - Remove country flag *"romulan_cheron_fleet_1_defeated"*
      - Remove country flag *"romulan_cheron_fleet_2_defeated"*
      - Remove country flag *"romulan_cheron_fleet_3_defeated"*
      - Remove country flag *"romulan_cheron_reserve_defeated"*
      - Remove country flag *"cheron_trap_sprung"*
      - Remove country flag *"cheron_feint_confirmed"*
      - Remove country flag *"cheron_peace_pressure_applied"*
    - Set ship flag *"ufp_cheron_task_force"*
    - **The fleet:**
      - Set fleet flag *"ufp_cheron_task_force"*
    - **Pick a random country:**
      - **Where:**
        - Country flag *"romulan_star_empire"* is set
      - **For every owned fleet:**
        - Remove fleet flag *"romulan_cheron_fleet_1"*
        - Remove fleet flag *"romulan_cheron_fleet_2"*
        - Remove fleet flag *"romulan_cheron_fleet_3"*
        - Remove fleet flag *"romulan_cheron_reserve"*
      - **Pick a random owned fleet:**
        - **Where:**
          - Ship class is **Military Ship**
        - **Set Location:**
          - **Target:** event_target:planet_cheron
          - +75 Distance
          - Angle:
        - Set fleet flag *"romulan_cheron_fleet_1"*
        - Set Fleet Stance: Aggressive
        - +500 Set Aggro Range
        - Set Aggro Range Measure From: Self
      - **Pick a random owned fleet:**
        - **Where:**
          - Ship class is **Military Ship**
          - **Not:** Fleet flag *"romulan_cheron_fleet_1"* is set
        - **Set Location:**
          - **Target:** event_target:planet_cheron
          - +75 Distance
          - Angle:
        - Set fleet flag *"romulan_cheron_fleet_2"*
        - Set Fleet Stance: Aggressive
        - +500 Set Aggro Range
        - Set Aggro Range Measure From: Self
      - **Pick a random owned fleet:**
        - **Where:**
          - Ship class is **Military Ship**
          - **Not:** Fleet flag *"romulan_cheron_fleet_1"* is set
          - **Not:** Fleet flag *"romulan_cheron_fleet_2"* is set
        - **Set Location:**
          - **Target:** event_target:planet_cheron
          - +75 Distance
          - Angle:
        - Set fleet flag *"romulan_cheron_fleet_3"*
        - Set Fleet Stance: Aggressive
        - +500 Set Aggro Range
        - Set Aggro Range Measure From: Self
    - **The owner:**
      - Trigger event [STH_war_story.136](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md) after 15 days

### Triggers events

- [Empty Orbit at Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.114.md) (`STH_war_story.114`)
- [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md)

### Flags set

`battle_of_cheron_started`, `cheron_feint_confirmed`, `romulan_cheron_fleet_1`, `romulan_cheron_fleet_2`, `romulan_cheron_fleet_3`, `ufp_cheron_task_force`

## Triggers (2)

Events this event fires:

- [Empty Orbit at Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.114.md) (`STH_war_story.114`) - from option 1
- [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md) - from option 1

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md)
- depth 4: [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md)
- depth 5: [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md)
- depth 6: [Battle of \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.54.md) (`STH_war_story.54`) <- **this event**

## Flags set by this event

`battle_of_cheron_started`, `cheron_feint_confirmed`, `romulan_cheron_fleet_1`, `romulan_cheron_fleet_2`, `romulan_cheron_fleet_3`, `ufp_cheron_task_force`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
