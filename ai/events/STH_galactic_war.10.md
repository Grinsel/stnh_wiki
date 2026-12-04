# STH_galactic_war.10

- **Type:** Event
- **ID:** `STH_galactic_war.10`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.10](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_galactic_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- Global flag *"galactic_war_YES"* is set OR Global flag *"STH_canon_mode_on"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 185
    - Years passed: at most 220
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 54
    - Years passed: at most 63
- Country flag *"cardassian_union"* is set
- Is independent
- **For any neighboring country where:**
  - Country flag *"united_federation_of_planets"* is set
  - **None of these:**
    - Is In Federation With: Root
    - Has Defensive Pact: Root
    - Has Overlord: Root

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"cardassian_federation_border_war_queued"*
- Trigger event [STH_galactic_war.11](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) after 100 days (random delay up to 150 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Set country flag *"cardassian_federation_border_war_queued"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md) <- **this event**
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)
- depth 2: [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`)
- depth 3: [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)
- depth 4: [Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) (`STH_galactic_war.14`)
- depth 4: [Starbase over \[bw_ufp_planet_target_02.GetName\] sabotaged!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.16.md) (`STH_galactic_war.16`)
- depth 5: [Sabotage Operation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.15.md) (`STH_galactic_war.15`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_galactic_war.17.md) (`STH_galactic_war.17`)
- depth 6: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.18.md) (`STH_galactic_war.18`)
- depth 7: [Incoming Transmission from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_galactic_war.19.md) (`STH_galactic_war.19`)
- depth 8: [Healthcare Emergency declared on \[border_war_plague_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.20.md) (`STH_galactic_war.20`)
- depth 9: [\[cardassia_ufp_border_ship_violation.GetName\] destroyed whilst on humanitarian mission](https://www.stnewhorizons.org/ai/events/STH_galactic_war.22.md) (`STH_galactic_war.22`)
- depth 10: [Tension rises between the UFP and Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_galactic_war.24.md) (`STH_galactic_war.24`)
- depth 10: [Transmission from Starfleet](https://www.stnewhorizons.org/ai/events/STH_galactic_war.25.md) (`STH_galactic_war.25`)

## Flags set by this event

`cardassian_federation_border_war_queued`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
