# Devastating Synth attack against \[romulan_nova_rescue_country.GetName\]

- **Type:** Event
- **ID:** `STH_admonition.127`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.127](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.127)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Devastating Synth attack against \[romulan_nova_rescue_country.GetName\] (text key `STH_admonition.127.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_marsAttack3` ([image](https://www.stnewhorizons.org/pictures/marsAttack3.webp))
- **Source file:** `STH_admonition_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Reports are coming in across various channels that the \[romulan_nova_rescue_country.GetSpeciesName\] world of \[romulan_nova_rescue_planet.GetName\] has been devastated in an unprovoked attack by a group of rogue A500 synthetic worker units. The planet's atmosphere has been described as an endless fire and the death toll appears to be devastating. The galactic community watches and waits for the official response from those involved.

## Description variant 2 of 2

The attack against the \[romulan_nova_rescue_country.GetSpeciesName\] world of \[romulan_nova_rescue_planet.GetName\] was spectacular, most of the ship building infrastructure has been crippled and the atmosphere of the planet continues to burn. Our spies confirm that no one suspects our involvement.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **If the following is true:**
  - Country flag *"romulan_star_empire"* is set
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Romulan Supernova
    - Set Situation Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`) - via option 1 "The planet burns."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [Devastating Synth attack against \[romulan_nova_rescue_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.127.md) (`STH_admonition.127`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
