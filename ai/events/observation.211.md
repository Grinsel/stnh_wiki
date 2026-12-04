# Hostage Deal

- **Type:** Event
- **ID:** `observation.211`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.211](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.211)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Hostage Deal (text key `observation.211.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The nation state on \[pre_ftl_planet.GetName\] that shot down our shuttle has sent an open transmission into space through one of their satellites. It appears to be intended for us.

They are demanding that we share some of our advanced technology with them in exchange for the lives of the scientists they captured at the shuttle crash site. If we refuse, our scientists are to be publicly executed live on their crude televised broadcasting system.

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 2 of 4

The consciousness on \[pre_ftl_planet.GetName\] that shot down our shuttle has sent an open transmission into space through one of their satellites. It appears to be intended for us.

They are demanding that we share some of our advanced technology with them in exchange for the lives of the scientists they captured at the shuttle crash site. If we refuse, our scientists are to be publicly executed live on their crude televised broadcasting system.

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Description variant 3 of 4

The nation state on \[pre_ftl_planet.GetName\] that shot down our shuttle has sent an open transmission into space through one of their satellites. It appears to be intended for us.

They are demanding that we share some of our advanced technology with them in exchange for the lives of the \[GetIndividualNamePlural\] they captured at the shuttle crash site. If we refuse, our \[GetIndividualNamePlural\] are to be publicly executed live on their crude televised broadcasting system.

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 4 of 4

The consciousness on \[pre_ftl_planet.GetName\] that shot down our shuttle has sent an open transmission into space through one of their satellites. It appears to be intended for us.

They are demanding that we share some of our advanced technology with them in exchange for the lives of the \[GetIndividualNamePlural\] they captured at the shuttle crash site. If we refuse, our \[GetIndividualNamePlural\] are to be publicly executed live on their crude televised broadcasting system.

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"observation_post_owner"*

## Options (3)

1. The safety of our people comes first.
2. The safety of our autonomous units comes first.
3. They are clearly not ready.

## Option 1 of 3: The safety of our people comes first.

Button text key: `observation.211.a`

### Shows if

The option is only shown if:

- Is a regular empire
- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 75

### Effects

- Gain Influence -75
- **FROM:**
  - **The owner:**
    - *\[pre_ftl_country.GetName\]: +50% Technological Progression Rate.*
    - ***Behind the scenes:***
      - Set country flag *"acquired_tech"*
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act

### Flags set

`acquired_tech`

## Option 2 of 3: The safety of our autonomous units comes first.

Button text key: `observation.211.a.gestalt`

### Shows if

The option is only shown if:

- Is a Gestalt Consciousness
- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 75

### Effects

- Gain Influence -75
- **FROM:**
  - **The owner:**
    - *\[pre_ftl_country.GetName\]: +50% Technological Progression Rate.*
    - ***Behind the scenes:***
      - Set country flag *"acquired_tech"*
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act

### Flags set

`acquired_tech`

## Option 3 of 3: They are clearly not ready.

Button text key: `observation.211.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [observation.212](https://www.stnewhorizons.org/ai/events/observation.212.md) after 20 days (random delay up to 10 days)

### Triggers events

- [Hostages Executed](https://www.stnewhorizons.org/ai/events/observation.212.md) (`observation.212`)

## Triggers (1)

Events this event fires:

- [Hostages Executed](https://www.stnewhorizons.org/ai/events/observation.212.md) (`observation.212`) - from option 3

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Hostage Deal](https://www.stnewhorizons.org/ai/events/observation.211.md) (`observation.211`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Hostage Deal](https://www.stnewhorizons.org/ai/events/observation.211.md) (`observation.211`) <- **this event**
- depth 1: [Hostages Executed](https://www.stnewhorizons.org/ai/events/observation.212.md) (`observation.212`)

## Flags set by this event

`acquired_tech`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
