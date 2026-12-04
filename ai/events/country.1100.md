# Mass Extinction

- **Type:** Event
- **ID:** `country.1100`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1100](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Mass Extinction (text key `country.1100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_galactic_senate` ([image](https://www.stnewhorizons.org/pictures/galactic_senate.webp))
- **Source file:** `country_events_2.txt`

## Description

Our first steps into the void beyond \[Root.Capital.GetName\] were driven not just by curiosity or conquest but by necessity.

The biosphere of \[Root.Capital.GetName\] has rapidly changed, with scientists warning of a potential mass extinction event, a cyclical purging of life inherent to planetary existence in the cosmos.

A research plan has been developed to study planets rendered uninhabitable by major astronomical incidents. By reconstructing these events, we hope to avoid a similar fate for \[Root.Capital.GetName\] and the \[Root.GetSpeciesName\] race.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **None of these:**
  - Has **Gestalt Consciousness** ethic
  - Has valid civic: **Life-Seeded**
  - Country flag *"starting_event"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"starting_event"*

## Options (1)

1. For a \[Root.GetSpeciesAdj\] future.

## Option 1 of 1: For a \[Root.GetSpeciesAdj\] future.

Button text key: `country.1100.a`

### Effects

- **Begin event chain:**
  - Event Chain: Mass Extinction Chain
  - **Target:** root
- ***Behind the scenes:***
  - Trigger event [country.1101](https://www.stnewhorizons.org/ai/events/country.1101.md)

### Triggers events

- [`country.1101`](https://www.stnewhorizons.org/ai/events/country.1101.md)

## Triggered By (1)

Events that fire this event:

- [`country.902`](https://www.stnewhorizons.org/ai/events/country.902.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`country.1101`](https://www.stnewhorizons.org/ai/events/country.1101.md) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`country.900`](https://www.stnewhorizons.org/ai/events/country.900.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.900`](https://www.stnewhorizons.org/ai/events/country.900.md)
- depth 1: [`country.901`](https://www.stnewhorizons.org/ai/events/country.901.md)
- depth 1: [`country.902`](https://www.stnewhorizons.org/ai/events/country.902.md)
- depth 2: [Wanderlust](https://www.stnewhorizons.org/ai/events/country.1000.md) (`country.1000`)
- depth 2: [Mass Extinction](https://www.stnewhorizons.org/ai/events/country.1100.md) (`country.1100`) <- **this event**
- depth 3: [Wanderlust: With Purpose](https://www.stnewhorizons.org/ai/events/country.1001.md) (`country.1001`)
- depth 3: [`country.1101`](https://www.stnewhorizons.org/ai/events/country.1101.md)

## Flags set by this event

`starting_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
