# Ancient Manufactory

- **Type:** Event
- **ID:** `anomaly.3127`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3127](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3127)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Ancient Manufactory (text key `anomaly.3125.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfromfrom`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Hidden:Owner:**
  - **Depending on:**
    - Trigger: Has Country Flag
    - **Opt2:**
      - The engineering corps completed their mission, retrofitting the decrepit mining station with adapted \[Root.Owner.GetSpeciesAdj\] parts and control mechanisms. There remain some aspects of the station's original function that are not entirely clear to us. It appears the manufactory was originally intended to mine and refine something other than the production minerals we are interested in. This bears further investigation.
    - **Opt3:**
      - The engineering corps completed their mission, retrofitting the decrepit mining station with adapted \[Root.Owner.GetSpeciesAdj\] parts and control mechanisms. We have received reports of an unknown substance recovered from the manufactory's processing chambers - it is possible that the station once mined and refined something other than the minerals we concern ourselves with.
    - **Fail text:**
      - The engineering corps completed their mission, retrofitting the decrepit mining station with adapted \[Root.Owner.GetSpeciesAdj\] parts and control mechanisms. We have received reports of an unknown substance recovered from the manufactory's processing chambers - it is possible that the station once mined and refined something other than the minerals we concern ourselves with.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remember this as target *"shipowner"*
  - Set country flag *"manufactory2"*

## Options (2)

1. There is much we can learn.
2. Interesting...

## Option 1 of 2: There is much we can learn.

Button text key: `anomaly.3127.a.2`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Materialist** ethic OR Has **Fanatic Materialist** ethic

### Effects

- **The owner:**
  - **Give Technology:**
    - Tech: Pergium Refining
- **The source (3rd level):**
  - **Create Mining Station:**
    - Owner: Event Target:Shipowner
  - ***Behind the scenes:***
    - Clear Deposits: **yes**
    - Add deposit: **Pergium Deposits**
- ***Behind the scenes:***
  - **The owner:**
    - Remove country flag *"opt2"*

## Option 2 of 2: Interesting...

Button text key: `anomaly.3127.a.3`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Has **Materialist** ethic
    - Has **Fanatic Materialist** ethic

### Effects

- **The owner:**
  - **Give Technology:**
    - Tech: Pergium Refining
- **The source (3rd level):**
  - **Create Mining Station:**
    - Owner: Event Target:Shipowner
  - ***Behind the scenes:***
    - Clear Deposits: **yes**
    - Add deposit: **Pergium Deposits**
- ***Behind the scenes:***
  - **The owner:**
    - Remove country flag *"opt3"*

## Triggered By (1)

Events that fire this event:

- [`anomaly.3131`](https://www.stnewhorizons.org/ai/events/anomaly.3131.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`anomaly.3131`](https://www.stnewhorizons.org/ai/events/anomaly.3131.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`anomaly.3131`](https://www.stnewhorizons.org/ai/events/anomaly.3131.md)
- depth 1: [Ancient Manufactory](https://www.stnewhorizons.org/ai/events/anomaly.3127.md) (`anomaly.3127`) <- **this event**

## Flags set by this event

`manufactory2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
