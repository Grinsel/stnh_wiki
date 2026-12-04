# Zhat Vash - Intelligence Report

- **Type:** Event
- **ID:** `STH_admonition.20`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.20](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Zhat Vash - Intelligence Report (text key `STH_admonition.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Our operatives have identified a leading scientist within the Romulan empire who has made headway into AI and synthetics, despite our efforts to crush this field of research. The scientist has been identified as \[zhat_vash_sci_target_leader.GetName\] and they clearly have a talent for the subject. We can arrange for one of our handlers to meet with the scientist and convince them to drop the matter, or we could always try to recruit them if they are sufficiently talented.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_zhat_vash_active"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"zhat_vash_sci_target_leader"* is set
  - Remember this as target *"zhat_vash_sci_target_leader"*

## Options (2)

1. Send the them to convince them.
2. Attempt to recruit.

## Option 1 of 2: Send the them to convince them.

Button text key: `STH_admonition.20.a`

### Triggers events

- [Scientist died](https://www.stnewhorizons.org/ai/events/STH_admonition.21.md) (`STH_admonition.21`)

## Option 2 of 2: Attempt to recruit.

Button text key: `STH_admonition.20.b`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"zhat_vash_sci_target_leader"* is set
  - Has Total Skill: at least 3

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"zhat_vash_sci_target_leader"* is set
    - **Not:** Has trait **Zhat Vash Operative**
  - Lose trait: **Expertise: Synthetics**
  - Gain trait: **Candidate to join the Zhat Vash**
- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **Enable special project:**
    - Name: The Admonition
    - Location: Event Target:Admonition Aia Planet
- **Otherwise:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship class is **Science Ship**
      - The leader exists
    - **Randomly choose one of:**
      - **10:**
        - **Modifier:**
          - `factor = 50`
          - **The leader:**
            - Has Total Skill: at least 5
        - **Randomly choose one of:**
          - **70:**
            - Trigger event [STH_admonition.4](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) after 1 days
          - **30:**
            - Trigger event [STH_admonition.5](https://www.stnewhorizons.org/ai/events/STH_admonition.5.md) after 1 days
      - **10:**
        - **Modifier:**
          - `factor = 50`
          - **The leader:**
            - Has Total Skill: at least 3
            - Has Total Skill: at most 4
        - **Randomly choose one of:**
          - **30:**
            - Trigger event [STH_admonition.4](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) after 1 days
          - **40:**
            - Trigger event [STH_admonition.5](https://www.stnewhorizons.org/ai/events/STH_admonition.5.md) after 1 days
          - **30:**
            - Trigger event [STH_admonition.6](https://www.stnewhorizons.org/ai/events/STH_admonition.6.md) after 1 days
      - **10:**
        - **Modifier:**
          - `factor = 100`
          - **The leader:**
            - Has Total Skill: at most 2
        - **Randomly choose one of:**
          - **10:**
            - Trigger event [STH_admonition.5](https://www.stnewhorizons.org/ai/events/STH_admonition.5.md) after 1 days
          - **90:**
            - Trigger event [STH_admonition.6](https://www.stnewhorizons.org/ai/events/STH_admonition.6.md) after 1 days

### Triggers events

- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.5.md) (`STH_admonition.5`)
- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.6.md) (`STH_admonition.6`)

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.10`](https://www.stnewhorizons.org/ai/events/STH_admonition.10.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`) - from option 2
- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.5.md) (`STH_admonition.5`) - from option 2
- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.6.md) (`STH_admonition.6`) - from option 2
- [Scientist died](https://www.stnewhorizons.org/ai/events/STH_admonition.21.md) (`STH_admonition.21`) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
