# STH_pirate.1

- **Type:** Event
- **ID:** `STH_pirate.1`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.1](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_pirate_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is Tng Era: **no**
- Is not an Assimilator
- Is Infester: **no**
- Years passed: at least 95
- **Not:** Country flag *"gorn_empire"* is set
- Has Established Contact: Event Target:Gorn Empire
- **For any owned fleet where:**
  - Ship class is **Transport Ship** OR Ship class is **Colony Ship** OR Ship class is **Colony Ship**
  - **The star system:**
    - Is Capital System: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Transport Ship** OR Ship class is **Colony Ship** OR Ship class is **Colony Ship**
    - **The star system:**
      - Is Capital System: **no**
  - Remember this as target *"gorn_target_ship"*
  - **The star system:**
    - Remember this as target *"gorn_target_system"*
  - Set fleet flag *"gorn_target_ship"*
  - Set Event Locked: **yes**
- Trigger event [STH_pirate.2](https://www.stnewhorizons.org/ai/events/STH_pirate.2.md) after 30 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [SOS call received](https://www.stnewhorizons.org/ai/events/STH_pirate.2.md) (`STH_pirate.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_pirate.1`](https://www.stnewhorizons.org/ai/events/STH_pirate.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_pirate.1`](https://www.stnewhorizons.org/ai/events/STH_pirate.1.md) <- **this event**
- depth 1: [SOS call received](https://www.stnewhorizons.org/ai/events/STH_pirate.2.md) (`STH_pirate.2`)

## Flags set by this event

`gorn_target_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
