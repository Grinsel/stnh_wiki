# Agent recruitment failed

- **Type:** Event
- **ID:** `STH_admonition.1005`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1005](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Agent recruitment failed (text key `STH_admonition.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Agent \[tal_shiar_recruit.GetName\] has failed to completed their training and is not ready to join the Tal Shiar as an agent of the empire. They will be eligible to apply to rejoin the Tal Shiar for some time and should consider themselves lucky to be able to continue to serve the Praetor.

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"tal_shiar_recruit"* is set
  - Remove leader flag *"tal_shiar_recruit"*
  - **Set Timed Leader Flag:**
    - Flag: Tal Shiar Recruit Failure
    - `days = 3600`
  - -100 Add Experience

### Flags set

`tal_shiar_recruit_failure`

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
- depth 5: [Agent recruitment failed](https://www.stnewhorizons.org/ai/events/STH_admonition.1005.md) (`STH_admonition.1005`) <- **this event**

## Flags set by this event

`tal_shiar_recruit_failure`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
