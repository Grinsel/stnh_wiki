# STH_war_story.125

- **Type:** Event
- **ID:** `STH_war_story.125`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.125](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.125)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Target "romulan star empire" exists
- Is at war with Target "romulan star empire"
- **Not:** Global flag *"battle_of_cheron_finished"* is set
- **Not:** Global flag *"battle_of_cheron_resolved"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "planet cheron" exists
- **Then do:**
  - **If the following is true:**
    - **Any Galaxy Planet:**
      - Has Carrier Flag: Planet Cheron
      - Is owned by Target "romulan star empire" OR Is owned by Target "garidian republic"
  - **Then do:**
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Planet Cheron
      - Remember this globally as target *"planet_cheron"*
  - **Otherwise:**
    - **Random Galaxy Planet:**
      - **Where:**
        - Is not the capital
        - Is owned by Target "romulan star empire"
      - Remember this globally as target *"planet_cheron"*
- **If the following is true:**
  - **Not:** Global flag *"battle_of_cheron_started"* is set
  - **For any country where:**
    - Country flag *"romulan_star_empire"* is set
    - Country flag *"cheron_romulan_feint_executed"* is set
- **Then do:**
  - Set country flag *"cheron_feint_confirmed"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"cheron_romulan_feint_executed"* is set
    - Trigger event [STH_war_story.127](https://www.stnewhorizons.org/ai/events/STH_war_story.127.md) after 1 days
- **Otherwise:**
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - **Every Owned Ship:**
      - Remove ship flag *"ufp_cheron_task_force"*
    - **For every owned fleet:**
      - Remove fleet flag *"ufp_cheron_task_force"*
  - **If the following is true:**
    - **Not:** Global flag *"battle_of_cheron_started"* is set
  - **Then do:**
    - Set global flag *"battle_of_cheron_started"*
    - Remove country flag *"romulan_cheron_fleet_1_defeated"*
    - Remove country flag *"romulan_cheron_fleet_2_defeated"*
    - Remove country flag *"romulan_cheron_fleet_3_defeated"*
    - Remove country flag *"romulan_cheron_reserve_defeated"*
    - Remove country flag *"cheron_trap_sprung"*
    - Remove country flag *"cheron_feint_confirmed"*
    - Remove country flag *"cheron_peace_pressure_applied"*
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
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Ship class is **Military Ship**
        - Num Ships: more than 0
      - **Set Location:**
        - **Target:** event_target:planet_cheron
        - +75 Distance
        - Angle:
      - Set fleet flag *"ufp_cheron_task_force"*
      - Set Fleet Stance: Aggressive
      - +500 Set Aggro Range
      - Set Aggro Range Measure From: Self
      - **Pick a random owned ship:**
        - Set ship flag *"ufp_cheron_task_force"*
  - **Otherwise, if:**
    - **For any owned fleet where:**
      - Fleet flag *"ufp_cheron_task_force"* is set
      - Num Ships: more than 0
  - **Then do:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"ufp_cheron_task_force"* is set
        - Num Ships: more than 0
      - **Set Location:**
        - **Target:** event_target:planet_cheron
        - +75 Distance
        - Angle:
      - Set Fleet Stance: Aggressive
      - +500 Set Aggro Range
      - Set Aggro Range Measure From: Self
      - **Pick a random owned ship:**
        - Set ship flag *"ufp_cheron_task_force"*
  - **Otherwise:**
    - *Log: "CHERON DEBUG: skipped UFP fleet teleport - player has not committed a Cheron task force"*
  - Trigger event [STH_war_story.136](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md) after 15 days

## Triggered By (2)

Events that fire this event:

- [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md) - via its own effects (not a specific option)
- [`STH_war_story.134`](https://www.stnewhorizons.org/ai/events/STH_war_story.134.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Shadows over Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.127.md) (`STH_war_story.127`) - from the event's own effects (not a specific option)
- [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md)
- depth 4: [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md) <- **this event**

## Flags set by this event

`battle_of_cheron_started`, `cheron_feint_confirmed`, `romulan_cheron_fleet_1`, `romulan_cheron_fleet_2`, `romulan_cheron_fleet_3`, `ufp_cheron_task_force`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
