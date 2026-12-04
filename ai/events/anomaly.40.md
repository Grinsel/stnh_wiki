# Automated Mining Base

- **Type:** Event
- **ID:** `anomaly.40`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.40](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.40)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Automated Mining Base (text key `anomaly.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

We have detected an automated mining base built in close orbit around asteroid \[From.GetName\]. There is scorching on the hull indicative of light weapons damage, and the facility appeared to be stuck in some kind of feedback loop. We have managed to reprogram the base systems and the facility is now fully under our control.

**Condition** (this text is used if):

- **The owner:**
  - **Any Planet Within Border:**
    - Is the same as Target "MiningPlanet"

## Description variant 2 of 4

We have detected an automated mining base built in close orbit around asteroid \[From.GetName\]. There are large chunks of the hull missing, the jagged holes indicative of heavy weapons damage. The station is beyond repair, but salvaging it will provide us with valuable materials.

**Condition** (this text is used if):

- **None of the following:**
  - **The owner:**
    - **Any Planet Within Border:**
      - Is the same as Target "MiningPlanet"

## Description variant 3 of 4

Sensor nodes have detected an automated mining base built in close orbit around asteroid \[From.GetName\]. There is scorching on the hull indicative of light weapons damage, and the facility appeared to be stuck in some kind of feedback loop. Our drones have managed to reprogram the base systems and the facility is now fully assimilated.

## Description variant 4 of 4

Sensor nodes have detected an automated mining base built in close orbit around asteroid \[From.GetName\]. There are large chunks of the hull missing, the jagged holes indicative of heavy weapons damage. The station is beyond repair, but salvaging it will provide the Collective with valuable materials.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
  - Remember this as target *"MyCountry"*
- **The source:**
  - Remember this as target *"MiningPlanet"*

## Options (3)

1. Excellent.
2. Excellent.
3. Excellent.

## Option 1 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of the following:**
    - **Any Planet Within Border:**
      - Is the same as Target "MiningPlanet"
- **The source:**
  - Has Minerals: Amount: more than 0

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Minerals
    - `value = 6`
    - `min = 100`
    - `max = 1000`

## Option 2 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of the following:**
    - **Any Planet Within Border:**
      - Is the same as Target "MiningPlanet"
- **The source:**
  - Has Energy Credits: Amount: more than 0

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 6`
    - `min = 100`
    - `max = 1000`

## Option 3 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **The owner:**
  - **Any Planet Within Border:**
    - Is the same as Target "MiningPlanet"

### Effects

- **The source:**
  - **Create Mining Station:**
    - Owner: ROOT.Owner

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Automated Mining Base](https://www.stnewhorizons.org/ai/events/anomaly.40.md) (`anomaly.40`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
