# Soji Asha dies

- **Type:** Event
- **ID:** `STH_synthetics.33`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.33](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Soji Asha dies (text key `STH_synthetics.33.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_androidDead` ([image](https://www.stnewhorizons.org/pictures/androidDead.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The attempted rescue was a disaster, the young android was only just able to escape from the trap set by one of the Zhat Vash agents who had been preying on her emotions, with only the barest head start against the agents tearing up the Cube to find her the mission did not stand a chance. Soji was cut down in a disrupter fire exchange.

All was not lost as diagrams found in the scientists quarters showed a planet with twin moons, which combined with the information from her sister, the team were able to locate the androids homeworld.

With the Zhat Vash on their tails the quickest route is via a Transwarp hub generated from the remains of the Borg Cube.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"la_sirena_crew_ashaSoji_dead"*

## Options (1)

1. Open the conduit.

## Option 1 of 1: Open the conduit.

Button text key: `STH_synthetics.33.a`

### Effects

- Small Fixed Influence Cost: **yes**
- Trigger event [STH_synthetics.34](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) after 2 days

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
- depth 9: [Soji Asha dies](https://www.stnewhorizons.org/ai/events/STH_synthetics.33.md) (`STH_synthetics.33`) <- **this event**

## Flags set by this event

`la_sirena_crew_ashaSoji_dead`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
