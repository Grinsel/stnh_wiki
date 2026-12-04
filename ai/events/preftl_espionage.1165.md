# The Great Pyramid

- **Type:** Event
- **ID:** `preftl_espionage.1165`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1165](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1165)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** The Great Pyramid (text key `observation.3135.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:great_pyramid_planet`
- **Picture:** `GFX_evt_discovered_hidden_door` ([image](https://www.stnewhorizons.org/pictures/discovered_hidden_door.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

Things appear to have settled on \[great_pyramid_planet.GetName\], despite our unscheduled interference with the society dwelling there. Our actions here did not amount to disaster: instead the local population have decided that the "Skyborn One" was simply a myth, and designated the pyramid as a site of special scientific interest.

The sheer speed with which the \[great_pyramid_country.GetSpeciesName\] arrived at this cultural and historical understanding has fascinated our scientists. It suggests a great capacity for logical thinking among \[root.GetPreFTLLower\] societies, even when they are faced with extraordinary events.

## Trigger Conditions

The event can only fire if:

- Target "great pyramid planet" exists
- Target "great pyramid spynetwork" exists

## Options (1)

1. Lucky.

## Option 1 of 1: Lucky.

Button text key: `observation.3137.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Influence
  - `value = 6`
  - `min = 40`
  - `max = 100`
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 18`
  - `min = 350`
  - `max = 100000`

## Triggered By (1)

Events that fire this event:

- [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1155.md) (`preftl_espionage.1155`) - via option 3 "Let us hope they forget all about it?"

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`preftl_espionage.1150`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1150.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl_espionage.1150`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1150.md)
- depth 1: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1155.md) (`preftl_espionage.1155`)
- depth 2: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1160.md) (`preftl_espionage.1160`)
- depth 2: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1165.md) (`preftl_espionage.1165`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
