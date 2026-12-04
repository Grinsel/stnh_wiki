# STH_synthetics.48

- **Type:** Event
- **ID:** `STH_synthetics.48`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.48](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.48)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_synthetic_revolution_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Country flag *"zhat_vash_war_country"* is set
- **FromFromFrom:**
  - Fleet flag *"zhat_vash_war_country_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "zhat vash war country":**
  - Destroy country: yes
- Set country flag *"coppelius_attack_defended"*
- Trigger event [STH_synthetics.50](https://www.stnewhorizons.org/ai/events/STH_synthetics.50.md) after 5 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [`STH_synthetics.50`](https://www.stnewhorizons.org/ai/events/STH_synthetics.50.md) - from the event's own effects (not a specific option)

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
- depth 7: [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.51.md) (`STH_synthetics.51`)
- depth 8: [`STH_synthetics.50`](https://www.stnewhorizons.org/ai/events/STH_synthetics.50.md)
- depth 9: [`STH_synthetics.48`](https://www.stnewhorizons.org/ai/events/STH_synthetics.48.md) <- **this event**

## Flags set by this event

`coppelius_attack_defended`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
