# Transmission from Starfleet

- **Type:** Event
- **ID:** `STH_galactic_war.25`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.25](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Transmission from Starfleet (text key `STH_galactic_war.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetRulerTitle\] \[Root.GetRulerName\] of the Cardassian Union, your unprovoked attacks against Federation ships, colonies and citizens ends now. We have only ever sought peaceful relations with our neighbours and we do not know what we have done to warrant your clear acts of agression, but we will be pushed no further, this is the last chance to avoid open hostility between our people.

## Description variant 2 of 2

\[Root.GetRulerTitle\] \[Root.GetRulerName\] of the Cardassian Union, whilst the evidence of your attacks against Federation ships, colonies and citizens is still unconfirmed we are in little doubt of your attacks against us. We have only ever sought peaceful relations with our neighbours and we do not know what we have done to warrant your clear acts of agression, but we will be pushed no further, this is the last chance to avoid open hostility between our people.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"ufp_leader"*

## Options (1)

1. Empty threats from a toothless power.

## Option 1 of 1: Empty threats from a toothless power.

Button text key: `STH_galactic_war.25.a`

## Triggered By (1)

Events that fire this event:

- [\[cardassia_ufp_border_ship_violation.GetName\] destroyed whilst on humanitarian mission](https://www.stnewhorizons.org/ai/events/STH_galactic_war.22.md) (`STH_galactic_war.22`) - via option 1 "Cardassia will attone for this.", option 2 "Suspect Cardassian involvement.", option 3 "Cardassia will attone for this.", option 4 "Suspect Cardassian involvement."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md)
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)
- depth 2: [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`)
- depth 3: [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)
- depth 4: [Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) (`STH_galactic_war.14`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_galactic_war.17.md) (`STH_galactic_war.17`)
- depth 6: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.18.md) (`STH_galactic_war.18`)
- depth 7: [Incoming Transmission from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_galactic_war.19.md) (`STH_galactic_war.19`)
- depth 8: [Healthcare Emergency declared on \[border_war_plague_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.20.md) (`STH_galactic_war.20`)
- depth 9: [\[cardassia_ufp_border_ship_violation.GetName\] destroyed whilst on humanitarian mission](https://www.stnewhorizons.org/ai/events/STH_galactic_war.22.md) (`STH_galactic_war.22`)
- depth 10: [Transmission from Starfleet](https://www.stnewhorizons.org/ai/events/STH_galactic_war.25.md) (`STH_galactic_war.25`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
