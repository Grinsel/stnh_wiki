# Wanderlust

- **Type:** Event
- **ID:** `country.1000`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1000](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Wanderlust (text key `country.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_hangar_bay` ([image](https://www.stnewhorizons.org/pictures/hangar_bay.webp))
- **Source file:** `country_events_2.txt`

## Description

The Head of the \[Root.GetName\]'s Research Department has gone missing.

Along with their privately-funded, highly experimental prototype Science Ship.

The incident has the scientific community on \[Root.Capital.GetName\] in an uproar.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **None of these:**
  - Has **Gestalt Consciousness** ethic
  - Country flag *"starting_event"* is set
  - Global flag *"wanderlust_ongoing"* is set
- **For any owned leader where:**
  - Is Councilor Type: Head of Research
  - Leader Class: Scientist

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"starting_event"*
- Set country flag *"scientist_country"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Councilor Type: Head of Research
  - Remember this globally as target *"wanderlust_scientist"*
  - Exile leader as: exiled_wanderlust_scientist

## Options (1)

1. How odd.

## Option 1 of 1: How odd.

Button text key: `country.1000.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1001](https://www.stnewhorizons.org/ai/events/country.1001.md) after 30 days

### Triggers events

- [Wanderlust: With Purpose](https://www.stnewhorizons.org/ai/events/country.1001.md) (`country.1001`)

## Triggered By (1)

Events that fire this event:

- [`country.902`](https://www.stnewhorizons.org/ai/events/country.902.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Wanderlust: With Purpose](https://www.stnewhorizons.org/ai/events/country.1001.md) (`country.1001`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`country.900`](https://www.stnewhorizons.org/ai/events/country.900.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.900`](https://www.stnewhorizons.org/ai/events/country.900.md)
- depth 1: [`country.901`](https://www.stnewhorizons.org/ai/events/country.901.md)
- depth 1: [`country.902`](https://www.stnewhorizons.org/ai/events/country.902.md)
- depth 2: [Wanderlust](https://www.stnewhorizons.org/ai/events/country.1000.md) (`country.1000`) <- **this event**
- depth 2: [Mass Extinction](https://www.stnewhorizons.org/ai/events/country.1100.md) (`country.1100`)
- depth 3: [Wanderlust: With Purpose](https://www.stnewhorizons.org/ai/events/country.1001.md) (`country.1001`)
- depth 3: [`country.1101`](https://www.stnewhorizons.org/ai/events/country.1101.md)

## Flags set by this event

`scientist_country`, `starting_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
