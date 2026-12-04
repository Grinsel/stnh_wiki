# Soji Asha Recruited

- **Type:** Event
- **ID:** `STH_synthetics.32`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.32](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Soji Asha Recruited (text key `STH_synthetics.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_sirenaCrew` ([image](https://www.stnewhorizons.org/pictures/sirenaCrew.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The daring rescue was a success, the Captain and is crew were able to infiltrate the Artifact using contacts within the management of the Reclamation Project - it pays to have friends! Once safely back onboard the Sirena, Soji was able to explain how she was a target of the same assassination plot that targeted her sister back on \[Root.capital_scope.GetName\].

She was able to escape due to the help from a pair of ex-Borg drones and able to stay one step ahead of the Zhat Vash agents attempting to capture her. Whilst on the run a memory came back of a distant home planet with two moon, combining this information with that of Dahj the team are able to find the location of the Androids home world. With the Zhat Vash on their tracks the quickest way of getting to Coppelius is via a Borg Transwarp conduit.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"la_sirena_crew_ashaSoji_alive"*
- **If the following is true:**
  - Country flag *"la_sirena_crew_ashaDahj_alive"* is set
- **Then do:**
  - Set country flag *"both_daughters_of_data"*
- **Otherwise:**
  - Set country flag *"soji_daughter_of_data"*

## Options (1)

1. Open the conduit.

## Option 1 of 1: Open the conduit.

Button text key: `STH_synthetics.32.a`

### Effects

- Massive Fixed Influence Reward: **yes**
- Trigger event [STH_synthetics.34](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) after 2 days
- Set variable *"la_sirena_crew"* = 1
- **Add Event Chain Counter:**
  - Event Chain: Picard 1 Chain
  - Counter: Crew Recruited
  - `amount = 1`

### Triggers events

- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`)

## Triggers (1)

Events this event fires:

- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)
- depth 7: [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`)
- depth 8: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`)
- depth 9: [Soji Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.32.md) (`STH_synthetics.32`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `picard_1_chain`

- **Title:** none in the data
- **Counters:** `crew_recruited` (goal 5)
- **Picture:** `sth_GFX_evt_LaSirena`
- **Source file:** `STH_picard_1_event_chains.txt`
- **Other events referring to it (8):** [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`), [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`), [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`), [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`), [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`), [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`), [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`), [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)

## Flags set by this event

`both_daughters_of_data`, `la_sirena_crew_ashaSoji_alive`, `soji_daughter_of_data`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
