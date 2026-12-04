# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.111`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.111](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Plans have been made and our most senior officials, admirals and states people have been rounded up and are gathering for the evacuation of Romulus, we must send transports to the planet to begin the process.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Romulus
  - Remember this as target *"planet_romulus_nova"*

## Options (2)

1. Prepare to evacuate the leadership.
2. Prepare to evacuate the leadership.

## Option 1 of 2: Prepare to evacuate the leadership.

Button text key: `STH_admonition.111.a`

### Shows if

The option is only shown if:

- Global flag *"borg_artifact_built"* is set

### Effects

- **Enable special project:**
  - Name: Prepare to Evacuate the Senate
  - Location: Event Target:Planet Romulus Nova
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_nova_rescue_country"* is set
  - Trigger event [STH_admonition.112](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md) after 5 days

### Triggers events

- [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)

## Option 2 of 2: Prepare to evacuate the leadership.

Button text key: `STH_admonition.111.a`

### Shows if

The option is only shown if:

- **Not:** Global flag *"borg_artifact_built"* is set

### Effects

- **Enable special project:**
  - Name: Prepare to Evacuate the Senate
  - Location: Event Target:Planet Romulus Nova
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_nova_rescue_country"* is set
  - Trigger event [STH_admonition.112](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md) after 5 days

### Triggers events

- [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)

## Triggered By (1)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.110.md) (`STH_admonition.110`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md) - from option 1, option 2

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.110.md) (`STH_admonition.110`)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.111.md) (`STH_admonition.111`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
