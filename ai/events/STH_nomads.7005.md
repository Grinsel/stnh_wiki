# Drifters and Settlers

- **Type:** Event
- **ID:** `STH_nomads.7005`
- **Listed in:** [Events > STH_nomads](https://www.stnewhorizons.org/ai/events/groups/sth-nomads.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nomads&selectedEvent=STH_nomads.7005](https://www.stnewhorizons.org/events.html?namespace=STH_nomads&selectedEvent=STH_nomads.7005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nomads` (faction: generic, category: misc, 2 events)
- **Title:** Drifters and Settlers (text key `nomads.7005.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:migrating_planet`
- **Picture:** `GFX_evt_nomad_default` ([image](https://www.stnewhorizons.org/pictures/nomad_default.webp))
- **Source file:** `STH_nomads_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

\[event_target:migrating_arkship.GetName\] has lain in orbit of \[event_target:migrating_planet.GetName\] long enough for the novelty to cut both ways. A handful of passengers, restless between ports of call, ask to be set ashore for good; below, locals queue at the booking desk for any berth aboard, eager to taste the wonders the brochures promised.

**Condition** (this text is used if):

- Has origin **Forever Cruise**

## Description variant 2 of 4

Our bio-trophies and the population of \[event_target:migrating_planet.GetName\] have begun gentle overtures across our hulls' boundary. Some of theirs ask sanctuary aboard \[event_target:migrating_arkship.GetName\]; some of ours wish to taste open sky. Perhaps we would maximize organic well-being by allowing the migration.

**Condition** (this text is used if):

- **Not:** Has origin **Forever Cruise**
- Has valid civic: **Rogue Servitor**

## Description variant 3 of 4

\[event_target:migrating_arkship.GetName\] has lain in orbit of \[event_target:migrating_planet.GetName\] long enough for crews and locals to recognize their kinship. A handful from each side now ask to swap berths: settled cousins eager for the open void, drifters drawn to solid ground among family.

**Condition** (this text is used if):

- **None of these:**
  - Has origin **Forever Cruise**
  - Has valid civic: **Rogue Servitor**
- **Target "migrating planet":**
  - **The owner:**
    - Is the same species as The root scope

## Description variant 4 of 4

\[event_target:migrating_arkship.GetName\] has lain in orbit of \[event_target:migrating_planet.GetName\] long enough for crews and locals to take measure of one another. A handful from each side now ask to swap berths: settled folk eager for the open void, drifters drawn to solid ground beneath their feet.

**Condition** (this text is used if):

- **None of these:**
  - Has origin **Forever Cruise**
  - Has valid civic: **Rogue Servitor**
  - **Target "migrating planet":**
    - **The owner:**
      - Is the same species as The root scope

## Trigger Conditions

The event can only fire if:

- Has Encountered Other Species: **yes**
- Country type is **Fail text**
- Is not homicidal
- **Any one of:**
  - **Not:** Has **Gestalt Consciousness** ethic
  - Has valid civic: **Rogue Servitor**
  - Has origin **Forever Cruise**
- **For any owned fleet where:**
  - Is Arkship Ship: **yes**
  - **The star system:**
    - **Any System Planet Colony:**
      - Can Receive Nomad Migration: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"migration_information"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Arkship Ship: **yes**
    - **The star system:**
      - **Any System Planet Colony:**
        - Can Receive Nomad Migration: **yes**
  - **Pick a random owned ship:**
    - **Where:**
      - Is Arkship Ship: **yes**
    - Remember this as target *"migrating_arkship"*
  - **The star system:**
    - **Random System Planet:**
      - **Where:**
        - Can Receive Nomad Migration: **yes**
      - Remember this as target *"migrating_planet"*

## Options (3)

1. Let them sign on, and welcome our visitors aboard.
2. Premission granted. This time...
3. Sedentaries have no place in our fleets.

## Option 1 of 3: Let them sign on, and welcome our visitors aboard.

Button text key: `nomads.7005.a`

### Requires

The option can only be picked if:

- Is not XenophobeIs not Xenophobe

### Effects

- **Set Policy:**
  - Policy: Refugees
  - Option: Refugees Welcome
- Arkship Migration Effect: **yes**

## Option 2 of 3: Premission granted. This time...

Button text key: `nomads.7005.b`

### Effects

- Arkship Migration Effect: **yes**

## Option 3 of 3: Sedentaries have no place in our fleets.

Button text key: `nomads.7005.c`

### Requires

The option can only be picked if:

- Is not XenophileIs not Xenophile

### Effects

- **Set Policy:**
  - Policy: Refugees
  - Option: No Refugees

## Triggered By (1)

Events that fire this event:

- [`nomads.7000`](https://www.stnewhorizons.org/ai/events/nomads.7000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Primary Logic Override Confirmed](https://www.stnewhorizons.org/ai/events/arkship.725.md) (`arkship.725`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Primary Logic Override Confirmed](https://www.stnewhorizons.org/ai/events/arkship.725.md) (`arkship.725`)
- depth 1: [`arkship.1`](https://www.stnewhorizons.org/ai/events/arkship.1.md)
- depth 2: [`nomads.7000`](https://www.stnewhorizons.org/ai/events/nomads.7000.md)
- depth 3: [Drifters and Settlers](https://www.stnewhorizons.org/ai/events/STH_nomads.7005.md) (`STH_nomads.7005`) <- **this event**

## Flags set by this event

`migration_information`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
