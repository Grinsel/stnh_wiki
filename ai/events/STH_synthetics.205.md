# The End is the Beginning

- **Type:** Event
- **ID:** `STH_synthetics.205`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.205](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The End is the Beginning (text key `STH_synthetics.205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

With the ancient machines defeated and the galaxy free from the annihilation that was planned, the \[synthetic_revolution_country.GetName\] can breathe a sigh of relief. The battle was hard fought and cost lives, but the invasion force has been stopped and the \[synthetic_revolution_country.GetName\] lives to see another day. We can only hope that the defeated machines were not able to alert any more of their species and the galaxy can remain safe, for now...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"coppelius_attack_defended"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [`STH_synthetics.204`](https://www.stnewhorizons.org/ai/events/STH_synthetics.204.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)
- depth 8: [`STH_synthetics.204`](https://www.stnewhorizons.org/ai/events/STH_synthetics.204.md)
- depth 9: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.205.md) (`STH_synthetics.205`) <- **this event**

## Flags set by this event

`coppelius_attack_defended`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
