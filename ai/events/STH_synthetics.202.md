# STH_synthetics.202

- **Type:** Event
- **ID:** `STH_synthetics.202`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.202](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.202)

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

- Global flag *"fallen_empire_synth_invasion_2"* is set
- **Not:** Global flag *"fallen_empire_synth_invasion_2_ended"* is set
- Picard Era: OR All Good Things Era: OR Relativity Era:
- **For any country where:**
  - Country flag *"awakened_synthetics"* is set
  - **Count Controlled Ship:**
    - `count = 0`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"fallen_empire_synth_invasion_2_ended"*
- **Every Playable Country:**
  - **Where:**
    - **Not:** Country flag *"awakened_synthetics"* is set
    - Has communications with Target "synthetic revolution country"
    - **Not:** Is the same as Target "synthetic revolution country"
  - Set country flag *"fallen_empire_synth_invasion_2_ended"*
  - Trigger event [STH_synthetics.203](https://www.stnewhorizons.org/ai/events/STH_synthetics.203.md) after 7 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"awakened_synthetics"* is set
  - Destroy country: yes

## Triggered By (1)

Events that fire this event:

- [`STH_synthetics.204`](https://www.stnewhorizons.org/ai/events/STH_synthetics.204.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.203.md) (`STH_synthetics.203`) - from the event's own effects (not a specific option)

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
- depth 9: [`STH_synthetics.202`](https://www.stnewhorizons.org/ai/events/STH_synthetics.202.md) <- **this event**

## Flags set by this event

`fallen_empire_synth_invasion_2_ended`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
