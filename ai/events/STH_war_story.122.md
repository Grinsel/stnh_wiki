# The Cheron Trap

- **Type:** Event
- **ID:** `STH_war_story.122`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.122](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.122)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** The Cheron Trap (text key `STH_war_story.122.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Cheron will not merely be a staging point. It will be a snare. Visible fleet movements will draw Federation eyes, while reserve forces wait just beyond the obvious concentration. If Starfleet lunges for a quick victory, it may instead find itself caught inside a Romulan design.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- Country flag *"cheron_romulan_trap"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"cheron_romulan_trap_active"*
- Set global flag *"battle_of_cheron_started"*
- **If the following is true:**
  - Target "united federation of planets" exists
- **Then do:**
  - **Target "united federation of planets":**
    - Remove country flag *"romulan_cheron_fleet_1_defeated"*
    - Remove country flag *"romulan_cheron_fleet_2_defeated"*
    - Remove country flag *"romulan_cheron_fleet_3_defeated"*
    - Remove country flag *"romulan_cheron_reserve_defeated"*
    - Remove country flag *"cheron_trap_sprung"*
    - Remove country flag *"cheron_feint_confirmed"*
    - Remove country flag *"cheron_peace_pressure_applied"*
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - **Every Owned Ship:**
        - Remove ship flag *"ufp_cheron_task_force"*
      - **For every owned fleet:**
        - Remove fleet flag *"ufp_cheron_task_force"*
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
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - **Not:** Fleet flag *"romulan_cheron_fleet_1"* is set
    - **Not:** Fleet flag *"romulan_cheron_fleet_2"* is set
    - **Not:** Fleet flag *"romulan_cheron_fleet_3"* is set
  - **Set Location:**
    - **Target:** event_target:planet_cheron
    - +75 Distance
    - Angle:
  - Set fleet flag *"romulan_cheron_reserve"*
  - Set Fleet Stance: Aggressive
  - +500 Set Aggro Range
  - Set Aggro Range Measure From: Self

## Options (1)

1. Spring the Trap.

## Option 1 of 1: Spring the Trap.

Button text key: `STH_war_story.122.a`

## Triggered By (1)

Events that fire this event:

- [`STH_war_story.124`](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.119`](https://www.stnewhorizons.org/ai/events/STH_war_story.119.md)
- depth 4: [`STH_war_story.124`](https://www.stnewhorizons.org/ai/events/STH_war_story.124.md)
- depth 5: [The Cheron Trap](https://www.stnewhorizons.org/ai/events/STH_war_story.122.md) (`STH_war_story.122`) <- **this event**

## Flags set by this event

`battle_of_cheron_started`, `cheron_romulan_trap_active`, `romulan_cheron_fleet_1`, `romulan_cheron_fleet_2`, `romulan_cheron_fleet_3`, `romulan_cheron_reserve`, `ufp_cheron_task_force`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
