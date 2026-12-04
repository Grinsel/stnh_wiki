# observation.3140

- **Type:** Event
- **ID:** `observation.3140`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.3140](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.3140)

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
- Is not Egalitarian
- **The capital planet:**
  - Has Observation Outpost: **yes**
  - **Observation Outpost Owner:**
    - Is Egalitarian
  - **Any Owned Pop Group:**
    - Is Egalitarian

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"indoctrination_cooldown"* (540 days)
- Shift Ethic: Egalitarian
- **If the following is true:**
  - Has authority type **Imperial** OR Has authority type **Dictatorial**
- **Then do:**
  - **Change government:**
    - Authority: Democratic
- **The capital planet:**
  - **Observation Outpost Owner:**
    - Trigger event [observation.3141](https://www.stnewhorizons.org/ai/events/observation.3141.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [\[From.GetSpeciesAdj\] Societal Shift](https://www.stnewhorizons.org/ai/events/observation.3141.md) (`observation.3141`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`observation.3140`](https://www.stnewhorizons.org/ai/events/observation.3140.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.3140`](https://www.stnewhorizons.org/ai/events/observation.3140.md) <- **this event**
- depth 1: [\[From.GetSpeciesAdj\] Societal Shift](https://www.stnewhorizons.org/ai/events/observation.3141.md) (`observation.3141`)

## Flags set by this event

`indoctrination_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
