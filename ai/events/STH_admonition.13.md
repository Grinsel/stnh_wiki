# Zhat Vash - Intelligence Report

- **Type:** Event
- **ID:** `STH_admonition.13`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.13](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Zhat Vash - Intelligence Report (text key `STH_admonition.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_zhatVash1` ([image](https://www.stnewhorizons.org/pictures/zhatVash1.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Our operatives have successfully uncovered the name of the enemy scientist foolishly furthering the research into AI. \[zhat_vash_sci_target_leader2.GetName\] of the \[zhat_vash_sci_target_leader2_country.GetName\] has made a name for themselves within the scientific community for their breakthrough work in the field of synthetics and must be dealt with appropriately.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"zhat_vash_sci_target_country"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Has trait **Expertise: Synthetics**
      - **Not:** Has trait **Zhat Vash Operative**
    - Set leader flag *"zhat_vash_sci_target_leader2"*
    - Remember this as target *"zhat_vash_sci_target_leader2"*

## Options (4)

1. Send an operative.
2. Send an operative.
3. Send an operative.
4. Cancel the mission.

## Option 1 of 4: Send an operative.

Button text key: `STH_admonition.13.a`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"zhat_vash_sci_target_leader2"* is set
  - +3 Has Total Skill

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_admonition.14](https://www.stnewhorizons.org/ai/events/STH_admonition.14.md) after 4 days
    - **40:**
      - Trigger event [STH_admonition.17](https://www.stnewhorizons.org/ai/events/STH_admonition.17.md) after 4 days

### Triggers events

- [Zhat Vash - Mission Successful](https://www.stnewhorizons.org/ai/events/STH_admonition.14.md) (`STH_admonition.14`)
- [Zhat Vash - Mission Failure](https://www.stnewhorizons.org/ai/events/STH_admonition.17.md) (`STH_admonition.17`)

## Option 2 of 4: Send an operative.

Button text key: `STH_admonition.13.b`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"zhat_vash_sci_target_leader2"* is set
  - Has Total Skill: at most 2

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_admonition.14](https://www.stnewhorizons.org/ai/events/STH_admonition.14.md) after 4 days
    - **20:**
      - Trigger event [STH_admonition.17](https://www.stnewhorizons.org/ai/events/STH_admonition.17.md) after 4 days

### Triggers events

- [Zhat Vash - Mission Successful](https://www.stnewhorizons.org/ai/events/STH_admonition.14.md) (`STH_admonition.14`)
- [Zhat Vash - Mission Failure](https://www.stnewhorizons.org/ai/events/STH_admonition.17.md) (`STH_admonition.17`)

## Option 3 of 4: Send an operative.

Button text key: `STH_admonition.13.c`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"zhat_vash_sci_target_leader2"* is set
  - Has Total Skill: more than 4

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_admonition.14](https://www.stnewhorizons.org/ai/events/STH_admonition.14.md) after 4 days
    - **90:**
      - Trigger event [STH_admonition.17](https://www.stnewhorizons.org/ai/events/STH_admonition.17.md) after 4 days

### Triggers events

- [Zhat Vash - Mission Successful](https://www.stnewhorizons.org/ai/events/STH_admonition.14.md) (`STH_admonition.14`)
- [Zhat Vash - Mission Failure](https://www.stnewhorizons.org/ai/events/STH_admonition.17.md) (`STH_admonition.17`)

## Option 4 of 4: Cancel the mission.

Button text key: `STH_admonition.13.d`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"zhat_vash_sci_target_country"* is set
    - Remove country flag *"zhat_vash_sci_target_country"*

## Triggered By (1)

Events that fire this event:

- [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.11.md) (`STH_admonition.11`) - via option 1 "Begin the investigation."

## Triggers (2)

Events this event fires:

- [Zhat Vash - Mission Successful](https://www.stnewhorizons.org/ai/events/STH_admonition.14.md) (`STH_admonition.14`) - from option 1, option 2, option 3
- [Zhat Vash - Mission Failure](https://www.stnewhorizons.org/ai/events/STH_admonition.17.md) (`STH_admonition.17`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`)
- depth 5: [`STH_admonition.10`](https://www.stnewhorizons.org/ai/events/STH_admonition.10.md)
- depth 6: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.11.md) (`STH_admonition.11`)
- depth 7: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.13.md) (`STH_admonition.13`) <- **this event**

## Flags set by this event

`zhat_vash_sci_target_leader2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
