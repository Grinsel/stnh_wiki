# The Admonition

- **Type:** Event
- **ID:** `STH_admonition.3`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.3](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** The Admonition (text key `STH_admonition.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_octSystem` ([image](https://www.stnewhorizons.org/pictures/oct_system.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The location provided by the Zhat Vash message leads to a previously unknown system, containing no less than eight stars! At the centre of this unnatural formation of stars lies a single planet, named Aia and this is where our Scientist has been asked to travel to uncover the secrets of the Admonition.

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

## Options (2)

1. Set course for Aia.
2. Set course for Aia.

## Option 1 of 2: Set course for Aia.

Button text key: `STH_admonition.3.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Large Political Bundle: **yes**
- **Enable special project:**
  - Name: The Admonition
  - Location: Event Target:Admonition Aia Planet

## Option 2 of 2: Set course for Aia.

Button text key: `STH_admonition.3.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Large Political Bundle: **yes**
- Set country flag *"romulan_zhat_vash_active"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
    - The leader exists
  - Trigger event [STH_admonition.4](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) after 10 days

### Triggers events

- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)

### Flags set

`romulan_zhat_vash_active`

## Triggered By (2)

Events that fire this event:

- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`) - via option 1 "We must investigate at once."
- [`STH_fix.6`](https://www.stnewhorizons.org/ai/events/STH_fix.6.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`) - from option 2

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`) <- **this event**

## Flags set by this event

`romulan_zhat_vash_active`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
