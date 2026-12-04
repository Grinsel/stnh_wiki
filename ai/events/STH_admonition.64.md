# Ferengi Pirates destroyed

- **Type:** Event
- **ID:** `STH_admonition.64`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.64](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.64)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Ferengi Pirates destroyed (text key `STH_admonition.64.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgArtifact` ([image](https://www.stnewhorizons.org/pictures/borgArtifact.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Following a fierce fight over a wrecked Borg Cube, the pirates under DaiMon Nunk appear to have be defeated. Leaving the Cube in the hands of the Romulan Star Empire. Scientists across the quadrant are curious to understand what is next for this once mighty ship.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"the_borg_collective"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Ferengi Pirates destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.63.md) (`STH_admonition.63`) - via option 1 "Understood."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [Ferengi Pirates destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.63.md) (`STH_admonition.63`)
- depth 4: [Ferengi Pirates destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.64.md) (`STH_admonition.64`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
