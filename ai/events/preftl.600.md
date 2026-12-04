# Steam Power

- **Type:** Event
- **ID:** `preftl.600`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.600](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.600)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Steam Power (text key `preftl.600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_medieval_alien_civilization` ([image](https://www.stnewhorizons.org/pictures/medieval_alien_civilization.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[GetPreFTLLower\] alien civilization on \[From.Capital.GetName\] has harnessed the power of vaporized liquid. Using the force produced by steam pressure, they have applied the technology to engine design. This has revolutionized their society in more ways than one - vehicles and machinery making can already be seen in their cities, and the first few factories are appearing. This world would appear to be on the brink of industrializing.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

The \[GetPreFTLLower\] hives on \[From.Capital.GetName\] have harnessed the power of vaporized liquid. Using the force produced by steam pressure, the technology has been applied to engine design. This has revolutionized both construction and transportation.

Vehicles can be seen transporting drones from cluster to cluster, and the first 'drone-free' factories are appearing. This world would appear to be on the brink of industrializing.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. An interesting development.

## Option 1 of 1: An interesting development.

Button text key: `preftl.600.a`

## Triggered By (1)

Events that fire this event:

- [`preftl.599`](https://www.stnewhorizons.org/ai/events/preftl.599.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.599`](https://www.stnewhorizons.org/ai/events/preftl.599.md)
- depth 2: [Steam Power](https://www.stnewhorizons.org/ai/events/preftl.600.md) (`preftl.600`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
