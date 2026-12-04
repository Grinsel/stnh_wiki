# The Ransomeers: Picking Up the Pieces

- **Type:** Event
- **ID:** `anomaly.3101`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3101](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Ransomeers: Picking Up the Pieces (text key `anomaly.3101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_space_station` ([image](https://www.stnewhorizons.org/pictures/space_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

As the pirate base slowly tears itself apart in a savage chain reaction instigated by our military vessels, the search for the captive crew of the Luxion begins.

If they made it to a lifeboat, they should be attempting to hail us by now...

## Trigger Conditions

The event can only fire if:

- The source exists
- Country flag *"captive_rescue"* is set
- **Has Relation Flag:**
  - Who: From
  - Flag: Ransomeer Relation
- **The source (3rd level):**
  - Fleet flag *"ransomeer_base_flag"* is set

## Options (1)

1. Scan all frequencies.

## Option 1 of 1: Scan all frequencies.

Button text key: `anomaly.3101.a`

### Effects

- ***Behind the scenes:***
  - **Remove Relation Flag:**
    - Who: Root
    - Flag: Ransomeer Relation
  - **The source:**
    - Destroy country: yes
  - Remove country flag *"captive_rescue"*
  - Set country flag *"ransomeer_done"*
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [anomaly.3102](https://www.stnewhorizons.org/ai/events/anomaly.3102.md)
    - **50:**
      - Trigger event [anomaly.3103](https://www.stnewhorizons.org/ai/events/anomaly.3103.md)

### Triggers events

- [Freed \[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3102.md) (`anomaly.3102`)
- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3103.md) (`anomaly.3103`)

### Flags set

`ransomeer_done`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (2)

Events this event fires:

- [Freed \[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3102.md) (`anomaly.3102`) - from option 1
- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3103.md) (`anomaly.3103`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Ransomeers: Picking Up the Pieces](https://www.stnewhorizons.org/ai/events/anomaly.3101.md) (`anomaly.3101`) <- **this event**
- depth 1: [Freed \[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3102.md) (`anomaly.3102`)
- depth 1: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3103.md) (`anomaly.3103`)
- depth 2: [The Ransomeers: All's Well?](https://www.stnewhorizons.org/ai/events/anomaly.3105.md) (`anomaly.3105`)
- depth 2: [The Ransomeers: Smoke and Ashes](https://www.stnewhorizons.org/ai/events/anomaly.3104.md) (`anomaly.3104`)

## Flags set by this event

`ransomeer_done`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
