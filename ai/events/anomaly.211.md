# Dimensional Drift

- **Type:** Event
- **ID:** `anomaly.211`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.211](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.211)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Dimensional Drift (text key `anomaly.211.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The missing members of the \[Root.GetName\]'s crew, thought lost to the dimensional rift, have reappeared.

They hailed us from aboard an unknown vessel, not entirely dissimilar to our own science ships, idling close to where the \[Root.GetName\] originally experienced the dimensional disturbance. They claim to remember nothing of their time outside our dimension, aside from a vague awareness of having been away for some time.

They wish for nothing but to return to service under Science Officer \[Root.GetLeaderName\], and intend to surrender their ship to \[Root.Owner.GetSpeciesAdj\] authorities.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"dimensional_planet"*

## Options (3)

1. Very well.
2. The safety of the \[Root.Owner.GetSpeciesAdj\] people hinges on their destruction.
3. The safety of the \[Root.Owner.GetSpeciesNamePlural\] hinges on their destruction.

## Option 1 of 3: Very well.

Button text key: `anomaly.211.a`

**Tooltip:** *Gain a Science Ship.* (key `anomaly.211.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Remember this as target *"owner_country"*
    - **Create a new fleet:**
      - Name: NAME Other Science Ship
      - **Effect:**
        - Transfer ownership to: The previous scope
        - **Create Ship Design:**
          - Design: NAME Prototype
        - **Create a new ship:**
          - Name: NAME From Beyond
          - Design: Last Created Design
          - Graphical Culture: Cytherian 01
          - Prefix: **no**
          - Upgradable: **no**
        - Set Location: Fromfrom

## Option 2 of 3: The safety of the \[Root.Owner.GetSpeciesAdj\] people hinges on their destruction.

Button text key: `anomaly.211.b`

**Tooltip:** *They turn hostile!* (key `anomaly.211.b.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has authority type **Machine Intelligence**

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.212](https://www.stnewhorizons.org/ai/events/anomaly.212.md)

### Triggers events

- [`anomaly.212`](https://www.stnewhorizons.org/ai/events/anomaly.212.md)

## Option 3 of 3: The safety of the \[Root.Owner.GetSpeciesNamePlural\] hinges on their destruction.

Button text key: `anomaly.211.c`

**Tooltip:** *They turn hostile!* (key `anomaly.211.b.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Has authority type **Machine Intelligence**

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.212](https://www.stnewhorizons.org/ai/events/anomaly.212.md)

### Triggers events

- [`anomaly.212`](https://www.stnewhorizons.org/ai/events/anomaly.212.md)

## Triggered By (1)

Events that fire this event:

- [Dimensional Pocket](https://www.stnewhorizons.org/ai/events/anomaly.210.md) (`anomaly.210`) - via option 1 "Unfortunate."

## Triggers (1)

Events this event fires:

- [`anomaly.212`](https://www.stnewhorizons.org/ai/events/anomaly.212.md) - from option 2, option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Dimensional Pocket](https://www.stnewhorizons.org/ai/events/anomaly.210.md) (`anomaly.210`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Dimensional Pocket](https://www.stnewhorizons.org/ai/events/anomaly.210.md) (`anomaly.210`)
- depth 1: [Dimensional Drift](https://www.stnewhorizons.org/ai/events/anomaly.211.md) (`anomaly.211`) <- **this event**
- depth 2: [`anomaly.212`](https://www.stnewhorizons.org/ai/events/anomaly.212.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
