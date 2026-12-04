# Wanderlust: A Glimpse

- **Type:** Event
- **ID:** `country.1005`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1005](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Wanderlust: A Glimpse (text key `country.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `country_events_2.txt`

## Description

The Researcher's ship is in this system - we think.

We are unable to lock in their position on sensors, but they are hailing us. Patching them through to \[Root.Capital.GetName\].

## Trigger Conditions

The event can only fire if:

- Country flag *"scientist_country"* is set
- **Not:** Country flag *"completed_rogue_scientist_1"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - Remember this as target *"scientist_portrait"*
- Set country flag *"completed_rogue_scientist_1"*
- **The source's source:**
  - Set star flag *"current_scientist_2_system"*
  - Remember this as target *"probe_attack_system"*

## Options (1)

1. Open comms.

## Option 1 of 1: Open comms.

Button text key: `country.1005.a`

### Effects

- End event chain: *"rogue_scientist_1_chain"*
- ***Behind the scenes:***
  - Trigger event [country.1010](https://www.stnewhorizons.org/ai/events/country.1010.md)

### Triggers events

- [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1010.md) (`country.1010`)

## Triggers (1)

Events this event fires:

- [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1010.md) (`country.1010`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Wanderlust: A Glimpse](https://www.stnewhorizons.org/ai/events/country.1005.md) (`country.1005`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Wanderlust: A Glimpse](https://www.stnewhorizons.org/ai/events/country.1005.md) (`country.1005`) <- **this event**
- depth 1: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1010.md) (`country.1010`)
- depth 2: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1011.md) (`country.1011`)
- depth 2: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1012.md) (`country.1012`)
- depth 3: [Wanderlust: The Drones](https://www.stnewhorizons.org/ai/events/country.1015.md) (`country.1015`)

## Flags set by this event

`completed_rogue_scientist_1`, `current_scientist_2_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
