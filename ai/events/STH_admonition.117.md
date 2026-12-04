# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.117`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.117](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.117.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_androids` ([image](https://www.stnewhorizons.org/pictures/androids.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Our science and engineering teams have approached us with a radical solution to address the production deficit. The use of a Synthetics workforce has never been considered within the \[romulan_nova_rescue_country.GetName\] before now, however the proposal from one of the countries leading synthetic experts includes adding a workforce of 'Soong-Type' Androids who can work faster, longer and more accurately. If accepted the scientist will offer their services to lead the new android workforce and guarantee the completion of the new fleet ahead of schedule. \[admonition_scientist.GetName\] working with the leading expert \[synth_expert_1.GetName\] using the very latest in synthetic technology vow to complete the work ahead of schedule.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_nova_rescue_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned leader where:**
    - Leader flag *"brucemaddox"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"brucemaddox"* is set
    - Set leader flag *"synth_expert_1"*
  - Remember this globally as target *"synth_expert_1"*
- **Otherwise, if:**
  - **For any owned leader where:**
    - Leader Class: Scientist
    - Has trait **Expertise: Synthetics**
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Has trait **Expertise: Synthetics**
      - Leader Class: Scientist
    - Remember this globally as target *"synth_expert_1"*
    - Set leader flag *"synth_expert_1"*
- **Otherwise, if:**
  - **For any owned leader where:**
    - Has Total Skill: at least 3
    - Leader Class: Scientist
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Hero: **no**
      - Leader Class: Scientist
    - Remember this globally as target *"synth_expert_1"*
    - Set leader flag *"synth_expert_1"*

## Options (3)

1. Opt for Synthetic expert.
2. Stand by our own experts.
3. Use a nominated leader.

## Option 1 of 3: Opt for Synthetic expert.

Button text key: `STH_admonition.117.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set

### Effects

- Set country flag *"admonition_scientist"*
- **The owner:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Owner Species
    - Name: Altan Inigo Soong
    - Gender: Male
    - +50 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Medical Consultant
      - Trait: Expertise: Synthetics
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Change Leader Portrait: AI Soong
      - Set leader flag *"admonition_scientist"*
      - Hero Recruit Message: **yes**
- **The newly created leader:**
  - Remember this as target *"admonition_scientist"*
- Trigger event [STH_admonition.118](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) after 1 days
- **Pick a random owned ship:**
  - **Where:**
    - **The fleet:**
      - **The leader:**
        - Leader flag *"synth_expert_1"* is set
  - **The fleet:**
    - Set Event Locked: **yes**
    - Remember this as target *"synth_expert_1_fleet"*
    - Set fleet flag *"synth_expert_1_fleet"*

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) (`STH_admonition.118`)

### Flags set

`admonition_scientist`, `synth_expert_1_fleet`

## Option 2 of 3: Stand by our own experts.

Button text key: `STH_admonition.117.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- **The owner:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Owner Species
    - Name:
    - Gender: Male
    - +3 Skill
    - **Traits:**
      - Trait: Medical Consultant
      - Trait: Expertise: Synthetics
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"admonition_scientist"*
- **The newly created leader:**
  - Remember this as target *"admonition_scientist"*
- Trigger event [STH_admonition.118](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) after 1 days
- **Pick a random owned fleet:**
  - **Where:**
    - **The fleet:**
      - **The leader:**
        - Leader flag *"synth_expert_1"* is set
  - **The fleet:**
    - Set Event Locked: **yes**
    - Remember this as target *"synth_expert_1_fleet"*
    - Set fleet flag *"synth_expert_1_fleet"*

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) (`STH_admonition.118`)

### Flags set

`admonition_scientist`, `synth_expert_1_fleet`

## Option 3 of 3: Use a nominated leader.

Button text key: `STH_admonition.117.c`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Has trait **Expertise: Synthetics**

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Expertise: Synthetics**
  - Set leader flag *"admonition_scientist"*
  - Remember this as target *"admonition_scientist"*
- Trigger event [STH_admonition.118](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) after 1 days
- **Pick a random owned ship:**
  - **Where:**
    - **The fleet:**
      - **The leader:**
        - Leader flag *"synth_expert_1"* is set
  - **The fleet:**
    - Set Event Locked: **yes**
    - Remember this as target *"synth_expert_1_fleet"*
    - Set fleet flag *"synth_expert_1_fleet"*

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) (`STH_admonition.118`)

### Flags set

`admonition_scientist`, `synth_expert_1_fleet`

## Triggered By (1)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) (`STH_admonition.114`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) (`STH_admonition.118`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) (`STH_admonition.114`)
- depth 5: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.117.md) (`STH_admonition.117`) <- **this event**

## Flags set by this event

`admonition_scientist`, `synth_expert_1`, `synth_expert_1_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
