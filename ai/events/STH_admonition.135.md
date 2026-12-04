# Romulan Star saved

- **Type:** Event
- **ID:** `STH_admonition.135`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.135](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.135)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Star saved (text key `STH_admonition.135.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The cries of joy sweep across the cities and provinces across the twin planets of Romulus and Remus from the capital to the valley of Chula and even down the dilithium mines of Remus. The state of fear and panic that was hanging over the empire have been removed and Romulans are free to plan their future once again.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"admonition_children_of_mars_complete"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Romulus
  - Remember this as target *"planet_romulus_nova"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Romulan Supernova
  - Abort Situation: This

## Options (1)

1. Long live Romulus.

## Option 1 of 1: Long live Romulus.

Button text key: `STH_admonition.135.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Apply modifier **"Saved from an Apocalypse"** for 720 days
- **Abort Special Project:**
  - Type: Prepare to Evacuate the Senate
  - Location: Event Target:Planet Romulus Nova
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Romulan Supernova
  - Abort Situation: This
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with Target "romulan star empire"
      - **Not:** Is the same as Target "romulan star empire"
    - Trigger event [STH_admonition.141](https://www.stnewhorizons.org/ai/events/STH_admonition.141.md)

### Triggers events

- [Romulan Star Saved](https://www.stnewhorizons.org/ai/events/STH_admonition.141.md) (`STH_admonition.141`)

## Triggered By (1)

Events that fire this event:

- [Salvation for the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.134.md) (`STH_admonition.134`) - via option 2 "Begin the Operation."

## Triggers (1)

Events this event fires:

- [Romulan Star Saved](https://www.stnewhorizons.org/ai/events/STH_admonition.141.md) (`STH_admonition.141`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Salvation for the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.134.md) (`STH_admonition.134`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Salvation for the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.134.md) (`STH_admonition.134`)
- depth 1: [Romulan Star saved](https://www.stnewhorizons.org/ai/events/STH_admonition.135.md) (`STH_admonition.135`) <- **this event**
- depth 2: [Romulan Star Saved](https://www.stnewhorizons.org/ai/events/STH_admonition.141.md) (`STH_admonition.141`)

## Flags set by this event

`admonition_children_of_mars_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
