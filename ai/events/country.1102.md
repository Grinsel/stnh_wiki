# country.1102

- **Type:** Event
- **ID:** `country.1102`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1102](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1102)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `country_events_2.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is player-controlled
  - Event chain *"mass_extinction_chain"* is active
- **The source:**
  - **Any System Planet:**
    - Has Carrier Flag: Massex 1 Planet OR Has Carrier Flag: Massex 2 Planet OR Has Carrier Flag: Massex 3 Planet OR Has Carrier Flag: Massex 4 Planet OR Has Carrier Flag: Massex 5 Planet

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - **Any System Planet:**
      - Has Carrier Flag: Massex 1 Planet
- **Then do:**
  - **The owner:**
    - Trigger event [country.1105](https://www.stnewhorizons.org/ai/events/country.1105.md)
- **If the following is true:**
  - **The source:**
    - **Any System Planet:**
      - Has Carrier Flag: Massex 2 Planet
- **Then do:**
  - **The owner:**
    - Trigger event [country.1110](https://www.stnewhorizons.org/ai/events/country.1110.md)
- **If the following is true:**
  - **The source:**
    - **Any System Planet:**
      - Has Carrier Flag: Massex 3 Planet
- **Then do:**
  - **The owner:**
    - Trigger event [country.1115](https://www.stnewhorizons.org/ai/events/country.1115.md)
- **If the following is true:**
  - **The source:**
    - **Any System Planet:**
      - Has Carrier Flag: Massex 4 Planet
- **Then do:**
  - **The owner:**
    - Trigger event [country.1120](https://www.stnewhorizons.org/ai/events/country.1120.md)
- **If the following is true:**
  - **The source:**
    - **Any System Planet:**
      - Has Carrier Flag: Massex 5 Planet
- **Then do:**
  - **The owner:**
    - Trigger event [country.1125](https://www.stnewhorizons.org/ai/events/country.1125.md)

## Triggers (5)

Events this event fires:

- [Mass Extinction: Broken Planet](https://www.stnewhorizons.org/ai/events/country.1105.md) (`country.1105`) - from the event's own effects (not a specific option)
- [Mass Extinction: Burned Planet](https://www.stnewhorizons.org/ai/events/country.1110.md) (`country.1110`) - from the event's own effects (not a specific option)
- [Mass Extinction: Desolate Planet](https://www.stnewhorizons.org/ai/events/country.1115.md) (`country.1115`) - from the event's own effects (not a specific option)
- [Mass Extinction: Noxious Planet](https://www.stnewhorizons.org/ai/events/country.1120.md) (`country.1120`) - from the event's own effects (not a specific option)
- [Mass Extinction: Chilly Planet](https://www.stnewhorizons.org/ai/events/country.1125.md) (`country.1125`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`country.1102`](https://www.stnewhorizons.org/ai/events/country.1102.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.1102`](https://www.stnewhorizons.org/ai/events/country.1102.md) <- **this event**
- depth 1: [Mass Extinction: Broken Planet](https://www.stnewhorizons.org/ai/events/country.1105.md) (`country.1105`)
- depth 1: [Mass Extinction: Burned Planet](https://www.stnewhorizons.org/ai/events/country.1110.md) (`country.1110`)
- depth 1: [Mass Extinction: Desolate Planet](https://www.stnewhorizons.org/ai/events/country.1115.md) (`country.1115`)
- depth 1: [Mass Extinction: Noxious Planet](https://www.stnewhorizons.org/ai/events/country.1120.md) (`country.1120`)
- depth 1: [Mass Extinction: Chilly Planet](https://www.stnewhorizons.org/ai/events/country.1125.md) (`country.1125`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
