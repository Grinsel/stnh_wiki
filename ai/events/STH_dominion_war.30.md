# In the Pale Moonlight

- **Type:** Event
- **ID:** `STH_dominion_war.30`
- **Listed in:** [Events > STH_dominion_war](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.30](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_war` (faction: dominion, category: war, 16 events)
- **Title:** In the Pale Moonlight (text key `STH_dominion_war.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_war_expansion_events.txt`

## Description

The Romulans remain neutral while the Dominion gathers strength. Honest diplomacy has failed. A more dangerous proposal has been placed before us: find or manufacture proof of a planned Dominion attack, then ensure the Romulans believe it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_pale_moonlight_offered"*
- **Pick a random owned leader:**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"benjaminsisko"* is set
    - **Modifier:**
      - `factor = 500`
      - Leader flag *"garak"* is set
  - Remember this globally as target *"pale_moonlight_leader"*

## Options (2)

1. Do what must be done.
2. The price is too high.

## Option 1 of 2: Do what must be done.

Button text key: `STH_dominion_war.30.a`

### Effects

- Set country flag *"sth_pale_moonlight_active"*
- **Enable special project:**
  - Name: STH PALE MOONLIGHT EVIDENCE
  - Owner: Root
  - Location: Root.Capital Scope

### Flags set

`sth_pale_moonlight_active`

## Option 2 of 2: The price is too high.

Button text key: `STH_dominion_war.30.b`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md)
- depth 1: [`STH_dominion_war.10`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.10.md)
- depth 1: [`STH_dominion_war.11`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.11.md)
- depth 1: [`STH_dominion_war.12`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.12.md)
- depth 1: [The Alpha Quadrant Stands Together](https://www.stnewhorizons.org/ai/events/STH_dominion_war.20.md) (`STH_dominion_war.20`)
- depth 1: [In the Pale Moonlight](https://www.stnewhorizons.org/ai/events/STH_dominion_war.30.md) (`STH_dominion_war.30`) <- **this event**
- depth 2: [The Dominion Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_war.13.md) (`STH_dominion_war.13`)

## Flags set by this event

`sth_pale_moonlight_active`, `sth_pale_moonlight_offered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
