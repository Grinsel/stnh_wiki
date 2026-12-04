# STH_synthetics.1

- **Type:** Event
- **ID:** `STH_synthetics.1`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.1](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Location scope:** `from`
- **Source file:** `STH_synthetic_revolution_events.txt`

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Country flag *"romulan_star_empire"* is set
- **Not:** Country flag *"synthetic_revolution_started"* is set
- Global flag *"the_borg_artifact_ship_abandoned"* is set OR Global flag *"borg_artifact_built"* is set
- Country flag *"romulan_nova_rescue_country"* is set
- Country flag *"children_of_mars_complete"* is set
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 234
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 89
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Romulan Nova Rescue Planet

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"synthetic_revolution_started"*
- Set country flag *"synthetic_revolution_country"*
- Trigger event [STH_synthetics.2](https://www.stnewhorizons.org/ai/events/STH_synthetics.2.md) after 2 days
- Trigger event [STH_synthetics.3](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) after 50 days (random delay up to 20 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`) - via option 1 "The planet burns."

## Triggers (2)

Events this event fires:

- [`STH_synthetics.2`](https://www.stnewhorizons.org/ai/events/STH_synthetics.2.md) - from the event's own effects (not a specific option)
- [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md) <- **this event**

## Flags set by this event

`synthetic_revolution_country`, `synthetic_revolution_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
