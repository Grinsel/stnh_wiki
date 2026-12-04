# Taking Stock

- **Type:** Event
- **ID:** `anomaly.3035`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3035](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3035)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Taking Stock (text key `anomaly.3035.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_physics_research` ([image](https://www.stnewhorizons.org/pictures/physics_research.webp))
- **Source file:** `anomaly_events_4.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The desert \[From.GetPlanetMoon\] \[From.GetName\] turned out to be rather unremarkable.

While the crew monitored silent instruments, Science Officer \[Root.GetLeaderName\] was idly eyeing the \[Root.GetName\]'s energy reserves. According to their report the \[Root.GetName\] was issued less than the standard amount of energy when it last left port, but is more likely that \[Root.GetLeaderName\]'s carefree approach to resource management is to blame for the deficit.

Regardless, the ship does need additional Energy Credits.

**Condition** (this text is used if):

- **The leader:**
  - Has trait **Carefree**

## Description variant 2 of 2

The desert \[From.GetPlanetMoon\] \[From.GetName\] turned out to be rather unremarkable.

While the crew monitored silent instruments, Science Officer \[Root.GetLeaderName\] was conscientiously taking inventory of the \[Root.GetName\]'s energy reserves. According to their report the \[Root.GetName\] was issued more than the standard amount of energy when it last left port, probably due to some clerical error.

\[Root.Leader.GetName\] has volunteered to return the excess to \[Root.Owner.GetSpeciesAdj\] authorities.

**Condition** (this text is used if):

- **The leader:**
  - Has trait **Meticulous**

## Options (2)

1. Typical.
2. Unexpected windfall.

## Option 1 of 2: Typical.

Button text key: `anomaly.3035.b`

### Shows if

The option is only shown if:

- **The leader:**
  - Has trait **Carefree**
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 75

### Effects

- **The owner:**
  - Gain Energy Credits -75
  - **Give Specimen:**
    - Key: Decayed Megathrusters

## Option 2 of 2: Unexpected windfall.

Button text key: `anomaly.3035.a`

### Shows if

The option is only shown if:

- **The leader:**
  - Has trait **Meticulous**

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 6`
    - `min = 100`
    - `max = 1000`
  - **Give Specimen:**
    - Key: Decayed Megathrusters

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
