# Zhat Vash - New Recruit

- **Type:** Event
- **ID:** `STH_admonition.31`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.31](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Zhat Vash - New Recruit (text key `STH_admonition.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_zhatVash2` ([image](https://www.stnewhorizons.org/pictures/zhatVash2.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Leader \[From.From.GetName\] has come to our attention as a potential new recruit for the Zhat Vash. They would first need to prove themselves via the Admonition, which has claimed the lives of many who have faced it previously.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned planet where:**
    - Has Carrier Flag: STH Aia Flag
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: STH Aia Flag
    - Remember this globally as target *"admonition_aia_planet"*
- **Otherwise:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Is the capital world
    - Remember this globally as target *"admonition_aia_planet"*

## Options (3)

1. Send the scientist.
2. Send the Admiral.
3. Cancel.

## Option 1 of 3: Send the scientist.

Button text key: `STH_admonition.31.a`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"zhat_vash_recruit"* is set
  - Leader Class: Scientist

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"zhat_vash_recruit"* is set
    - **Not:** Has trait **Zhat Vash Operative**
    - Leader Class: Scientist
    - Is Head Of Research: **no**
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
      - **The leader:**
        - Has trait **Candidate to join the Zhat Vash**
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

## Option 2 of 3: Send the Admiral.

Button text key: `STH_admonition.31.b`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"zhat_vash_recruit"* is set
  - Is Stnh Commander: **yes**

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"zhat_vash_recruit"* is set
    - Is Stnh Commander: **yes**
    - **Not:** Has trait **Zhat Vash Operative**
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
      - Ship class is **Military Ship**
      - The leader exists
      - **The leader:**
        - Has trait **Candidate to join the Zhat Vash**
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

## Option 3 of 3: Cancel.

Button text key: `STH_admonition.31.c`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"zhat_vash_recruit"* is set
    - Leader Class: Scientist
  - Remove leader flag *"zhat_vash_recruit"*
  - Set leader flag *"zhat_vash_rejected"*

### Flags set

`zhat_vash_rejected`

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.30`](https://www.stnewhorizons.org/ai/events/STH_admonition.30.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`) - from option 1, option 2
- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.5.md) (`STH_admonition.5`) - from option 1, option 2
- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.6.md) (`STH_admonition.6`) - from option 1, option 2

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [Zhat Vash - New Recruit](https://www.stnewhorizons.org/ai/events/STH_admonition.31.md) (`STH_admonition.31`) <- **this event**

## Flags set by this event

`zhat_vash_rejected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
