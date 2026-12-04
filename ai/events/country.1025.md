# Wanderlust: Special Project Completed

- **Type:** Event
- **ID:** `country.1025`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1025](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1025)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Wanderlust: Special Project Completed (text key `country.1025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `country_events_2.txt`

## Description

Having decoded the intricate web of energy signatures left behind by the Chair's elusive Science Ship, we are on their trail once again.

Consult the Situation Log for details.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"scientist_probed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove country flag *"scientist_probed"*

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- **The owner:**
  - **Begin event chain:**
    - Event Chain: Rogue Scientist 2 Chain
    - **Target:** this
  - ***Behind the scenes:***
    - Trigger event [country.1026](https://www.stnewhorizons.org/ai/events/country.1026.md)

### Triggers events

- [`country.1026`](https://www.stnewhorizons.org/ai/events/country.1026.md)

## Triggers (1)

Events this event fires:

- [`country.1026`](https://www.stnewhorizons.org/ai/events/country.1026.md) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Wanderlust: Special Project Completed](https://www.stnewhorizons.org/ai/events/country.1025.md) (`country.1025`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Wanderlust: Special Project Completed](https://www.stnewhorizons.org/ai/events/country.1025.md) (`country.1025`) <- **this event**
- depth 1: [`country.1026`](https://www.stnewhorizons.org/ai/events/country.1026.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
