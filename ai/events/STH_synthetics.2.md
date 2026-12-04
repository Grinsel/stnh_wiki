# STH_synthetics.2

- **Type:** Event
- **ID:** `STH_synthetics.2`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.2](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Location scope:** `from`
- **Source file:** `STH_synthetic_revolution_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_synthetics.2"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"synthetic_revolution_country"* is set
  - Remember this globally as target *"synthetic_revolution_country"*
- **Create a new species:**
  - Name: Organic Android
  - Class: Android
  - Portrait: Organic Android
  - Namelist: Organic Android
  - **Traits:**
    - Trait: Android
    - Trait: Custom-Made
    - Trait: Biosynthetic
    - Ideal Planet Class: Class M-H (Torrid)
  - **Effect:**
    - Set species flag *"organic_android_species"*
    - Set species flag *"cybernetic_species"*
    - Set species flag *"organic_species"*
- **Last Created Species:**
  - Remember this globally as target *"organic_android"*

## Triggered By (1)

Events that fire this event:

- [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)
- depth 7: [`STH_synthetics.2`](https://www.stnewhorizons.org/ai/events/STH_synthetics.2.md) <- **this event**

## Flags set by this event

`cybernetic_species`, `organic_android_species`, `organic_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
