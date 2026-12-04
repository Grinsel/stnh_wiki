# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_admonition.1002`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1002](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_zhatVash2` ([image](https://www.stnewhorizons.org/pictures/zhatVash2.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Our secret agencies recruit only the most cunning and skilled Romulan men and women, who have proven that they have the unique skills that are demanded from all Tal Shiar Operative, or maybe the rumours are true and there is an even more discreet organisation that requires talented Romulans.A high turnover in agents is a hazard of the job and so we must constantly look for those leaders who have the talent we need. Review a list of potential recruits.

**Condition** (this text is used if):

- Has Tal Shiar: **yes**

## Options (3)

1. Recruit for the Tal Shiar.
2. Recruit for the Zhat Vash.
3. Back.

## Option 1 of 3: Recruit for the Tal Shiar.

Button text key: `STH_admonition.1002.a`

### Requires

The option can only be picked if:

- **Not:** Country flag *"sth_romulan_esp_recruit_1"* is set
- **For any owned leader where:**
  - Has Total Skill: at least 3
  - **None of these:**
    - Has trait **Tal Shiar Operative**
    - Has trait **Zhat Vash Operative**
    - Has trait **Candidate to join the Zhat Vash**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_admonition.1003](https://www.stnewhorizons.org/ai/events/STH_admonition.1003.md)

### Triggers events

- [Tal Shiar Recruitment Candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1003.md) (`STH_admonition.1003`)

## Option 2 of 3: Recruit for the Zhat Vash.

Button text key: `STH_admonition.1002.b`

### Requires

The option can only be picked if:

- Has Edict: Edict Zhat Vash
- **Not:** Country flag *"sth_romulan_esp_recruit_2"* is set
- **For any owned leader where:**
  - Leader Class: Scientist OR Is Stnh Commander:
  - Has Total Skill: at least 5
  - Has trait **Tal Shiar Operative**
  - **None of these:**
    - Has trait **Zhat Vash Operative**
    - Has trait **Candidate to join the Zhat Vash**

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_admonition.1006](https://www.stnewhorizons.org/ai/events/STH_admonition.1006.md)

### Triggers events

- [Zhat Vash recruitment candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1006.md) (`STH_admonition.1006`)

## Option 3 of 3: Back.

Button text key: `STH_espionage_mechanic.3.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.2](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)

## Triggered By (1)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) - via option 4 "Secret Agency recruitment."

## Triggers (3)

Events this event fires:

- [Tal Shiar Recruitment Candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1003.md) (`STH_admonition.1003`) - from option 1
- [Zhat Vash recruitment candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1006.md) (`STH_admonition.1006`) - from option 2
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) - from option 3

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_admonition.1002.md) (`STH_admonition.1002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
