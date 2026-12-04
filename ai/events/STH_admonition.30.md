# STH_admonition.30

- **Type:** Event
- **ID:** `STH_admonition.30`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.30](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_admonition_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_zhat_vash_leader_cooldown"* is set
- Country flag *"romulan_zhat_vash_active"* is set AND Has Edict: Edict Zhat Vash

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_zhat_vash_leader_cooldown"* (2000 days)
- **The source:**
  - **If the following is true:**
    - Leader Class: Scientist
    - Num Traits: fewer than 3
    - **None of these:**
      - Has trait **Zhat Vash Operative**
      - Has trait **Candidate to join the Zhat Vash**
      - Leader flag *"has_gained_level_trait"* is set
      - Leader flag *"zhat_vash_rejected"* is set
      - Is Head Of Research: **yes**
  - **Then do:**
    - Set leader flag *"zhat_vash_recruit"*
    - **The owner:**
      - Trigger event [STH_admonition.31](https://www.stnewhorizons.org/ai/events/STH_admonition.31.md)
    - Remember this as target *"zhat_vash_recruit_name"*
  - **If the following is true:**
    - Is Stnh Commander: **yes**
    - Num Traits: fewer than 3
    - **None of these:**
      - Leader flag *"has_gained_level_trait"* is set
      - Leader flag *"zhat_vash_rejected"* is set
      - Has trait **Zhat Vash Operative**
      - Has trait **Candidate to join the Zhat Vash**
  - **Then do:**
    - Set leader flag *"zhat_vash_recruit"*
    - **The owner:**
      - Trigger event [STH_admonition.31](https://www.stnewhorizons.org/ai/events/STH_admonition.31.md)
    - Remember this as target *"zhat_vash_recruit_name"*
  - **If the following is true:**
    - Leader Class: Official
  - **Then do:**
    - *Log: "STH_admonition.30 - gov ignore"*
  - **If the following is true:**
    - Is Military Leader: **yes**
  - **Then do:**
    - *Log: "STH_admonition.30 - general ignore"*
  - **If the following is true:**
    - Is the ruler
  - **Then do:**
    - *Log: "STH_admonition.30 - ruler ignore"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_level_up`

## Triggers (1)

Events this event fires:

- [Zhat Vash - New Recruit](https://www.stnewhorizons.org/ai/events/STH_admonition.31.md) (`STH_admonition.31`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [Zhat Vash - New Recruit](https://www.stnewhorizons.org/ai/events/STH_admonition.31.md) (`STH_admonition.31`)
- depth 5: [`STH_admonition.30`](https://www.stnewhorizons.org/ai/events/STH_admonition.30.md) <- **this event**

## Flags set by this event

`romulan_zhat_vash_leader_cooldown`, `zhat_vash_recruit`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
