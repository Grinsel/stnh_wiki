# The Ransomeers: Best Laid Plans

- **Type:** Event
- **ID:** `anomaly.3095`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3095](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3095)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Ransomeers: Best Laid Plans (text key `anomaly.3095.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_space_station` ([image](https://www.stnewhorizons.org/pictures/space_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The pirate base, while fairly inconspicuous, is obvious when you know what to look for.

A fleet in confused formation slowly drifts out from behind the re-purposed mining complex - they were obviously not expecting company.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Star flag *"ransomeer_system"* is set
- **The owner:**
  - Country flag *"captive_rescue"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remove star flag *"ransomeer_system"*

## Options (1)

1. Open comms. The captives need to be ready.

## Option 1 of 1: Open comms. The captives need to be ready.

Button text key: `anomaly.3095.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [anomaly.3096](https://www.stnewhorizons.org/ai/events/anomaly.3096.md)

### Triggers events

- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3096.md) (`anomaly.3096`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_fleet`

## Triggers (1)

Events this event fires:

- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3096.md) (`anomaly.3096`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Ransomeers: Best Laid Plans](https://www.stnewhorizons.org/ai/events/anomaly.3095.md) (`anomaly.3095`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Ransomeers: Best Laid Plans](https://www.stnewhorizons.org/ai/events/anomaly.3095.md) (`anomaly.3095`) <- **this event**
- depth 1: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3096.md) (`anomaly.3096`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
