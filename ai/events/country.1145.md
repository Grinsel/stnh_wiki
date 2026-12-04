# Mass Extinction: Toxic

- **Type:** Event
- **ID:** `country.1145`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1145](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1145)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Mass Extinction: Toxic (text key `country.1145.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_alien_nature` ([image](https://www.stnewhorizons.org/pictures/alien_nature.webp))
- **Source file:** `country_events_2.txt`

## Description

The cracks in the planet's crust, initially thought to be caused by tectonic activity, are actually lasting marks of enormous roots burrowing through the earth.

At some point in the past, a mutation, possibly induced by sapient beings, caused the native plant life to grow uncontrollably. Many of these plants reproduce through pollination, with countless gametes carried by currents in the lower atmosphere.

What was once a mild irritation escalated, as the increase in atmosphere-borne particles choked the life out of all animals on the planet within months.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Add Event Chain Counter:**
    - Event Chain: Mass Extinction Chain
    - Counter: Mass Extinctions Reconstructed
    - `amount = 1`

## Options (2)

1. OK
2. OK

## Option 1 of 2: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- **The owner:**
  - **Has Completed Event Chain Counter:**
    - Event Chain: Mass Extinction Chain
    - Counter: Mass Extinctions Reconstructed

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [country.1155](https://www.stnewhorizons.org/ai/events/country.1155.md)

### Triggers events

- [Mass Extinction: Study Complete](https://www.stnewhorizons.org/ai/events/country.1155.md) (`country.1155`)

## Option 2 of 2: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of the following:**
    - **Has Completed Event Chain Counter:**
      - Event Chain: Mass Extinction Chain
      - Counter: Mass Extinctions Reconstructed

## Triggers (1)

Events this event fires:

- [Mass Extinction: Study Complete](https://www.stnewhorizons.org/ai/events/country.1155.md) (`country.1155`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Mass Extinction: Asteroid](https://www.stnewhorizons.org/ai/events/country.1130.md) (`country.1130`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Mass Extinction: Asteroid](https://www.stnewhorizons.org/ai/events/country.1130.md) (`country.1130`)
- depth 1: [Mass Extinction: Study Complete](https://www.stnewhorizons.org/ai/events/country.1155.md) (`country.1155`)
- depth 2: [Mass Extinction: Molten](https://www.stnewhorizons.org/ai/events/country.1135.md) (`country.1135`)
- depth 2: [Mass Extinction: Barren](https://www.stnewhorizons.org/ai/events/country.1140.md) (`country.1140`)
- depth 2: [Mass Extinction: Toxic](https://www.stnewhorizons.org/ai/events/country.1145.md) (`country.1145`) <- **this event**
- depth 2: [Mass Extinction: Frozen](https://www.stnewhorizons.org/ai/events/country.1150.md) (`country.1150`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
