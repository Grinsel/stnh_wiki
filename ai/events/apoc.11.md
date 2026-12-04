# Gateway Constructed

- **Type:** Event
- **ID:** `apoc.11`
- **Listed in:** [Events > apoc](https://www.stnewhorizons.org/ai/events/groups/apoc.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=apoc&selectedEvent=apoc.11](https://www.stnewhorizons.org/events.html?namespace=apoc&selectedEvent=apoc.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `apoc` (faction: generic, category: misc, 3 events)
- **Title:** Gateway Constructed (text key `apoc.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_drifting_gateway` ([image](https://www.stnewhorizons.org/pictures/drifting_gateway.webp))
- **Source file:** `apocalypse_events.txt`

## Description

In what can only be described as a triumph of science and engineering, we have finished construction of our first operational Gateway in the \[gateway_system.GetName\] system! The device has formed a stable subspace conduit and established a successful link with the rest of the galaxy's Gateway network.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"gateway_reactivated"* is set
  - Country flag *"gateway_built"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"gateway_system"*
- Set country flag *"gateway_built"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

## Flags set by this event

`gateway_built`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
