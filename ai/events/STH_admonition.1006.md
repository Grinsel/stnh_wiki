# Zhat Vash recruitment candidate

- **Type:** Event
- **ID:** `STH_admonition.1006`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1006](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Zhat Vash recruitment candidate (text key `STH_admonition.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Leader \[zhat_vash_recruit_1.GetName\] has come to our attention as a potential new recruit for the Zhat Vash. They would first need to prove themselves via the Admonition, which has claimed the lives of many who have faced it previously, if they are ready to delve deeper into the mysteries of the universe then they should arrive at the coordinates provided and undertake the mysterious Admonition, but be warned few survive the process.

**Condition** (this text is used if):

- Has Tal Shiar: **yes**

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist OR Is Stnh Commander:
    - **None of the following:**
      - **The owner:**
        - Country flag *"sth_romulan_esp_recruit_2"* is set
    - **None of these:**
      - Has trait **Tal Shiar Operative**
      - Has trait **Zhat Vash Operative**
      - Has trait **Candidate to join the Zhat Vash**
    - Has Total Skill: at least 4
  - Gain trait: **Candidate to join the Zhat Vash**
  - Set leader flag *"zhat_vash_recruit_1"*
  - Remember this as target *"zhat_vash_recruit_1"*

## Options (2)

1. Begin the Admonition.
2. Back.

## Option 1 of 2: Begin the Admonition.

Button text key: `STH_admonition.1006.a`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader flag *"zhat_vash_recruit_1"* is set

### Effects

- **Enable special project:**
  - Name: The Admonition
  - Location: Event Target:Admonition Aia Planet
- **Enable special project:**
  - Name: The Admonition
  - Location: Event Target:Admonition Aia Planet
- Set country flag *"sth_romulan_esp_recruit_2"* (3000 days)

### Flags set

`sth_romulan_esp_recruit_2`

## Option 2 of 2: Back.

Button text key: `STH_espionage_mechanic.3.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.2](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"zhat_vash_recruit_1"* is set
  - Remove leader flag *"zhat_vash_recruit_1"*
  - Lose trait: **Candidate to join the Zhat Vash**

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)

## Triggered By (1)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_admonition.1002.md) (`STH_admonition.1002`) - via option 2 "Recruit for the Zhat Vash."

## Triggers (1)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) - from option 2

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Zhat Vash recruitment candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1006.md) (`STH_admonition.1006`) <- **this event**

## Flags set by this event

`sth_romulan_esp_recruit_2`, `zhat_vash_recruit_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
