# country.900

- **Type:** Event
- **ID:** `country.900`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.900](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.900)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `country_events_2.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The capital planet -> The star system:**
    - **None of the following:**
      - **Any System Planet:**
        - **Is Surveyed:**
          - Who: ROOT
          - Status: **no**
- **Then do:**
  - Trigger event [country.902](https://www.stnewhorizons.org/ai/events/country.902.md) after 60 days (random delay up to 20 days)
- **Otherwise:**
  - Trigger event [country.901](https://www.stnewhorizons.org/ai/events/country.901.md) after 90 days

## Triggers (2)

Events this event fires:

- [`country.901`](https://www.stnewhorizons.org/ai/events/country.901.md) - from the event's own effects (not a specific option)
- [`country.902`](https://www.stnewhorizons.org/ai/events/country.902.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`country.900`](https://www.stnewhorizons.org/ai/events/country.900.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.900`](https://www.stnewhorizons.org/ai/events/country.900.md) <- **this event**
- depth 1: [`country.901`](https://www.stnewhorizons.org/ai/events/country.901.md)
- depth 1: [`country.902`](https://www.stnewhorizons.org/ai/events/country.902.md)
- depth 2: [Wanderlust](https://www.stnewhorizons.org/ai/events/country.1000.md) (`country.1000`)
- depth 2: [Mass Extinction](https://www.stnewhorizons.org/ai/events/country.1100.md) (`country.1100`)
- depth 3: [Wanderlust: With Purpose](https://www.stnewhorizons.org/ai/events/country.1001.md) (`country.1001`)
- depth 3: [`country.1101`](https://www.stnewhorizons.org/ai/events/country.1101.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
