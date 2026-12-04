# Synthetics Expert Resigns

- **Type:** Event
- **ID:** `STH_admonition.152`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.152](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.152)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Synthetics Expert Resigns (text key `STH_admonition.152.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_admonition_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

In a shocking act of defiance \[admonition_scientist_exile_2.GetName\] has resigned their commission and their role as a leading robotics expert within \[Root.GetName\] and has gone into exile as a direct result of our recent policy announcements around AI. This is a major setback to our research efforts in this department.

## Description variant 2 of 2

In a shocking turn of events \[admonition_scientist_exile_2.GetName\] has resigned their commision, unable to continue with the guilt in their role in the recent destruction and in the face of public anger at their involvement.

## Options (2)

1. This is a loss to our science division.
2. This is a loss to our science division.

## Option 1 of 2: This is a loss to our science division.

Button text key: `STH_admonition.152.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- Small Fixed Influence Cost: **yes**
- **If the following is true:**
  - **For any owned leader where:**
    - Leader flag *"synth_expert_1"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"synth_expert_1"* is set
    - Exile leader as: admonition_scientist_exile_2
    - Set leader flag *"admonition_scientist_exile_2"*
- **Otherwise, if:**
  - **For any owned leader where:**
    - Leader Class: Scientist
    - Has trait **Expertise: Synthetics**
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Has trait **Expertise: Synthetics**
      - Leader Class: Scientist
    - Remember this globally as target *"admonition_scientist_exile_2"*
    - Exile leader as: admonition_scientist_exile_2
    - Set leader flag *"admonition_scientist_exile_2"*
- **Otherwise, if:**
  - **For any owned leader where:**
    - Has Total Skill: at least 3
    - Leader Class: Scientist
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Hero: **no**
      - Leader Class: Scientist
    - Remember this globally as target *"admonition_scientist_exile_2"*
    - Exile leader as: admonition_scientist_exile_2
    - Set leader flag *"admonition_scientist_exile_2"*

### Flags set

`admonition_scientist_exile_2`

## Option 2 of 2: This is a loss to our science division.

Button text key: `STH_admonition.152.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- Small Fixed Influence Cost: **yes**
- **If the following is true:**
  - **For any owned leader where:**
    - Leader Class: Scientist
    - Leader flag *"synth_expert_1"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"synth_expert_1"* is set
    - Remember this globally as target *"admonition_scientist_exile_2"*
    - Exile leader as: admonition_scientist_exile_2
    - Set leader flag *"admonition_scientist_exile_2"*
- **Otherwise, if:**
  - **For any owned leader where:**
    - Has Total Skill: at least 3
    - Leader Class: Scientist
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Hero: **no**
      - Leader Class: Scientist
    - Exile leader as: admonition_scientist_exile_2
    - Set leader flag *"em_ai_concern_2"*

### Flags set

`admonition_scientist_exile_2`, `em_ai_concern_2`

## Triggered By (2)

Events that fire this event:

- [Children of \[romulan_nova_rescue_planet.GetName\] Aftermath](https://www.stnewhorizons.org/ai/events/STH_admonition.150.md) (`STH_admonition.150`) - via option 1 "Research into Synthetic Life is banned.", option 2 "Allow Synthetic usage to continue."
- [Supernova Refugee Crisis](https://www.stnewhorizons.org/ai/events/STH_admonition.155.md) (`STH_admonition.155`) - via option 6 "Revise list."

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Supernova Refugee Crisis](https://www.stnewhorizons.org/ai/events/STH_admonition.155.md) (`STH_admonition.155`)
- depth 5: [Synthetics Expert Resigns](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) (`STH_admonition.152`) <- **this event**

## Flags set by this event

`admonition_scientist_exile_2`, `em_ai_concern_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
