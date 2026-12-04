# Agent successfully recruited

- **Type:** Event
- **ID:** `STH_admonition.1004`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1004](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Agent successfully recruited (text key `STH_admonition.1004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Agent \[tal_shiar_recruit.GetName\] has successfully completed their training and is ready to join the Tal Shiar as an agent of the empire. These agents receive special training and have a unique skill set which allows them to serve the Empire at the discretion of the powerful Tal Shiar.

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_admonition.1004.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"tal_shiar_recruit"* is set
  - Gain trait: **Tal Shiar Operative**
  - Remove leader flag *"tal_shiar_recruit"*
  - +200 Add Experience

## Triggered By (1)

Events that fire this event:

- [Tal Shiar Recruitment Candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1003.md) (`STH_admonition.1003`) - via option 1 "Dispatch \[tal_shiar_recruit.GetName\] to the Tal Shiar facility."

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Tal Shiar Recruitment Candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1003.md) (`STH_admonition.1003`)
- depth 5: [Agent successfully recruited](https://www.stnewhorizons.org/ai/events/STH_admonition.1004.md) (`STH_admonition.1004`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
