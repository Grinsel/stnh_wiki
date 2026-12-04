# observation.3138

- **Type:** Event
- **ID:** `observation.3138`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.3138](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.3138)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `observation_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Primitive**
- **Not:** Country flag *"indoctrination_cooldown"* is set
- Is not Authoritarian
- **The capital planet:**
  - Has Observation Outpost: **yes**
  - **Observation Outpost Owner:**
    - Is Authoritarian
  - **Any Owned Pop Group:**
    - Is Authoritarian

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"indoctrination_cooldown"* (540 days)
- Shift Ethic: Authoritarian
- **If the following is true:**
  - Has authority type **Democratic** OR Has authority type **Oligarchic**
- **Then do:**
  - **Change government:**
    - Authority: Imperial
- **The capital planet:**
  - **Observation Outpost Owner:**
    - Trigger event [observation.3139](https://www.stnewhorizons.org/ai/events/observation.3139.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [\[From.GetSpeciesAdj\] Societal Shift](https://www.stnewhorizons.org/ai/events/observation.3139.md) (`observation.3139`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`observation.3138`](https://www.stnewhorizons.org/ai/events/observation.3138.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.3138`](https://www.stnewhorizons.org/ai/events/observation.3138.md) <- **this event**
- depth 1: [\[From.GetSpeciesAdj\] Societal Shift](https://www.stnewhorizons.org/ai/events/observation.3139.md) (`observation.3139`)

## Flags set by this event

`indoctrination_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
