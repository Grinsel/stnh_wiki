# Ferengi Pirates destroyed

- **Type:** Event
- **ID:** `STH_admonition.63`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.63](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.63)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Ferengi Pirates destroyed (text key `STH_admonition.63.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgArtifact` ([image](https://www.stnewhorizons.org/pictures/borgArtifact.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Following a fierce fight over a damaged Borg Cube, our forces have defeated those filthy Ferengi pirates and killed their hideously little leader. They will not trouble us again. The Borg ship is now all ours, and the recommendation from our Scientific leaders is to invite a galaxy wide project in to oversee the reclamation of the Cube, this will ensure that we obtain all the benefits without the costs.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Add Stored Research:**
  - Type: Engineering
  - `amount = 300`
- **Add Stored Research:**
  - Type: Physics
  - `amount = 300`
- Trigger event [STH_admonition.52](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) after 10 days (random delay up to 5 days)
- **For every country:**
  - **Where:**
    - Is a normal country
    - Has communications with Target "romulan star empire"
    - **Not:** Is the same as Target "romulan star empire"
  - Trigger event [STH_admonition.64](https://www.stnewhorizons.org/ai/events/STH_admonition.64.md)

### Triggers events

- [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- [Ferengi Pirates destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.64.md) (`STH_admonition.64`)

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.62`](https://www.stnewhorizons.org/ai/events/STH_admonition.62.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`) - from option 1
- [Ferengi Pirates destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.64.md) (`STH_admonition.64`) - from option 1

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [Ferengi Pirates destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.63.md) (`STH_admonition.63`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
