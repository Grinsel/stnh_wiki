# STH_admonition.62

- **Type:** Event
- **ID:** `STH_admonition.62`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.62](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.62)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_admonition_events.txt`

## Trigger Conditions

The event can only fire if:

- The source exists
- **This scope:**
  - Country flag *"romulan_star_empire"* is set
- **The source:**
  - Country flag *"nunks_marauders_country"* is set
- **FromFromFrom:**
  - Fleet flag *"nunks_pirate_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_admonition.62 - Nunk Destroyed"*
- **Target "nunks marauders country":**
  - Destroy country: yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_admonition.63](https://www.stnewhorizons.org/ai/events/STH_admonition.63.md) after 3 days
- Set global flag *"borg_artifact_built"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Ferengi Pirates destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.63.md) (`STH_admonition.63`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [Ferengi Pirates destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.63.md) (`STH_admonition.63`)
- depth 4: [`STH_admonition.62`](https://www.stnewhorizons.org/ai/events/STH_admonition.62.md) <- **this event**

## Flags set by this event

`borg_artifact_built`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
