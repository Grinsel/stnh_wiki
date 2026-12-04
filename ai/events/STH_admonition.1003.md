# Tal Shiar Recruitment Candidate

- **Type:** Event
- **ID:** `STH_admonition.1003`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1003](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Tal Shiar Recruitment Candidate (text key `STH_admonition.1003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

One of our leaders, \[tal_shiar_recruit.GetName\], has demonstrated the skills and prowess to be considered for recruitment into the Tal Shiar operation.

We can now decide whether to approach \[tal_shiar_recruit.GetName\] and offer them a position within the agency, they would need to complete some 'tests' to assure their handlers that they are up to the challenge... be warned not all agents are suitable.

**Condition** (this text is used if):

- Has Tal Shiar: **yes**

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - **None of the following:**
      - **The owner:**
        - Country flag *"sth_romulan_esp_recruit_1"* is set
    - **None of these:**
      - Leader flag *"tal_shiar_recruit_failure"* is set
      - Has trait **Tal Shiar Operative**
      - Has trait **Zhat Vash Operative**
      - Has trait **Candidate to join the Zhat Vash**
    - Has Total Skill: at least 4
  - Set leader flag *"tal_shiar_recruit"*
  - Remember this as target *"tal_shiar_recruit"*

## Options (2)

1. Dispatch \[tal_shiar_recruit.GetName\] to the Tal Shiar facility.
2. Back.

## Option 1 of 2: Dispatch \[tal_shiar_recruit.GetName\] to the Tal Shiar facility.

Button text key: `STH_admonition.1003.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"sth_romulan_esp_recruit_1"* is set
- **For any owned leader where:**
  - Leader flag *"tal_shiar_recruit"* is set

### Effects

- Massive Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_admonition.1004](https://www.stnewhorizons.org/ai/events/STH_admonition.1004.md) after 30 days (random delay up to 10 days)
    - **40:**
      - Trigger event [STH_admonition.1005](https://www.stnewhorizons.org/ai/events/STH_admonition.1005.md) after 30 days (random delay up to 10 days)
- Set country flag *"sth_romulan_esp_recruit_1"* (1800 days)

### Triggers events

- [Agent successfully recruited](https://www.stnewhorizons.org/ai/events/STH_admonition.1004.md) (`STH_admonition.1004`)
- [Agent recruitment failed](https://www.stnewhorizons.org/ai/events/STH_admonition.1005.md) (`STH_admonition.1005`)

### Flags set

`sth_romulan_esp_recruit_1`

## Option 2 of 2: Back.

Button text key: `STH_espionage_mechanic.3.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.2](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md)
- Huge Fixed Influence Cost: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"tal_shiar_recruit"* is set
  - Remove leader flag *"tal_shiar_recruit"*
- Set country flag *"sth_romulan_esp_recruit_1"* (800 days)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)

### Flags set

`sth_romulan_esp_recruit_1`

## Triggered By (1)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_admonition.1002.md) (`STH_admonition.1002`) - via option 1 "Recruit for the Tal Shiar."

## Triggers (3)

Events this event fires:

- [Agent successfully recruited](https://www.stnewhorizons.org/ai/events/STH_admonition.1004.md) (`STH_admonition.1004`) - from option 1
- [Agent recruitment failed](https://www.stnewhorizons.org/ai/events/STH_admonition.1005.md) (`STH_admonition.1005`) - from option 1
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) - from option 2

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Tal Shiar Recruitment Candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1003.md) (`STH_admonition.1003`) <- **this event**

## Flags set by this event

`sth_romulan_esp_recruit_1`, `tal_shiar_recruit`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
