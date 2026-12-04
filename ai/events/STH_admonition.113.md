# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.113`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.113](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The task force set up to provide aid to Romulus has reached its conclusion and have recommended the planet \[romulan_nova_rescue_planet.GetName\] to use as a staging ground to assemble the rescue flotilla. The resources and access to the nearby shipyards will make it an ideal location to begin construction and gathering of the required materials.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_nova_rescue_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_nova_rescue_raising_fleet"*

## Options (3)

1. Begin the Operation.
2. Begin the Operation.
3. We need to build up our stockpile.

## Option 1 of 3: Begin the Operation.

Button text key: `STH_admonition.113.a`

### Shows if

The option is only shown if:

- Is player-controlled
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1000
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at least 1000

### Effects

- Gain Energy Credits -1000, Minerals -1000, Trained Officers -100
- **Enable special project:**
  - Name: Assemble the rescue Flotilla
  - Location: Event Target:Romulan Nova Rescue Planet
- Trigger event [STH_admonition.155](https://www.stnewhorizons.org/ai/events/STH_admonition.155.md) after 20 days

### Triggers events

- [Supernova Refugee Crisis](https://www.stnewhorizons.org/ai/events/STH_admonition.155.md) (`STH_admonition.155`)

## Option 2 of 3: Begin the Operation.

Button text key: `STH_admonition.113.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Gain Energy Credits -1000, Minerals -1000, Trained Officers -100
- Trigger event [STH_admonition.114](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) after 100 days

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) (`STH_admonition.114`)

## Option 3 of 3: We need to build up our stockpile.

Button text key: `STH_admonition.113.b`

### Shows if

The option is only shown if:

- Is player-controlled
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at most 1000
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at most 1000

### Effects

- Gain Energy Credits -1000, Minerals -1000, Trained Officers -100
- Trigger event [STH_admonition.113](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) after 30 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)

## Triggered By (2)

Events that fire this event:

- [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md) - via its own effects (not a specific option)
- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`) - via option 3 "We need to build up our stockpile."

## Triggers (3)

Events this event fires:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`) - from option 3
- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) (`STH_admonition.114`) - from option 2
- [Supernova Refugee Crisis](https://www.stnewhorizons.org/ai/events/STH_admonition.155.md) (`STH_admonition.155`) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`) <- **this event**

## Flags set by this event

`romulan_nova_rescue_raising_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
