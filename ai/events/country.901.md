# country.901

- **Type:** Event
- **ID:** `country.901`
- **Listed in:** [Events > country](groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.901](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.901)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `country_events_2.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The capital planet:**
    - Colony Age: more than 24
- **Then do:**
  - Trigger event [country.902](country.902.md) after 60 days (random delay up to 20 days)
- **Otherwise, if:**
  - **The capital planet -> The star system:**
    - **None of the following:**
      - **Any System Planet:**
        - **Is Surveyed:**
          - Who: ROOT
          - Status: **no**
- **Then do:**
  - Trigger event [country.902](country.902.md) after 60 days (random delay up to 20 days)
- **Otherwise:**
  - Trigger event [country.901](country.901.md) after 60 days

## Triggered By (2)

Events that fire this event:

- [`country.900`](country.900.md) - via its own effects (not a specific option)
- [`country.901`](country.901.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`country.901`](country.901.md) - from the event's own effects (not a specific option)
- [`country.902`](country.902.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`country.900`](country.900.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.900`](country.900.md)
- depth 1: [`country.901`](country.901.md) <- **this event**
- depth 1: [`country.902`](country.902.md)
- depth 2: [Wanderlust](country.1000.md) (`country.1000`)
- depth 2: [Mass Extinction](country.1100.md) (`country.1100`)
- depth 3: [Wanderlust: With Purpose](country.1001.md) (`country.1001`)
- depth 3: [`country.1101`](country.1101.md)

---

[Events index](index.md) | [All areas](../index.md)
