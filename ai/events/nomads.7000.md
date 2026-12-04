# nomads.7000

- **Type:** Event
- **ID:** `nomads.7000`
- **Listed in:** [Events > nomads](https://www.stnewhorizons.org/ai/events/groups/nomads.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.7000](https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.7000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nomads` (faction: generic, category: misc, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_events_1.txt`

## Trigger Conditions

The event can only fire if:

- Is not homicidal
- Country type is **Fail text**
- Has Encountered Other Species: **yes**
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

- **If the following is true:**
  - **Not:** Country flag *"migration_information"* is set
- **Then do:**
  - Trigger event [STH_nomads.7005](https://www.stnewhorizons.org/ai/events/STH_nomads.7005.md)
- **Otherwise, if:**
  - Has policy: *"refugees_allowed"*
- **Then do:**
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
    - **The owner:**
      - Arkship Migration Effect: **yes**
  - **If the following is true:**
    - **Not:** Country flag *"nomad_migration_toast_recent"* is set
  - **Then do:**
    - Set country flag *"nomad_migration_toast_recent"* (1 years)
    - **Create Message:**
      - Type: MESSAGE NOMAD MIGRATION
      - Localization: $ARKSHIP$ has exchanged a portion of its population with planet.
      - `days = 30`
      - **Target:** event_target:migrating_planet
      - **Variable:**
        - Type: Name
        - Localization: planet
        - Scope: Event Target:Migrating Planet
      - **Variable:**
        - Type: Name
        - Localization: ARKSHIP
        - Scope: Event Target:Migrating Arkship

## Triggered By (1)

Events that fire this event:

- [`arkship.1`](https://www.stnewhorizons.org/ai/events/arkship.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Drifters and Settlers](https://www.stnewhorizons.org/ai/events/STH_nomads.7005.md) (`STH_nomads.7005`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Primary Logic Override Confirmed](https://www.stnewhorizons.org/ai/events/arkship.725.md) (`arkship.725`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Primary Logic Override Confirmed](https://www.stnewhorizons.org/ai/events/arkship.725.md) (`arkship.725`)
- depth 1: [`arkship.1`](https://www.stnewhorizons.org/ai/events/arkship.1.md)
- depth 2: [`nomads.7000`](https://www.stnewhorizons.org/ai/events/nomads.7000.md) <- **this event**
- depth 3: [Drifters and Settlers](https://www.stnewhorizons.org/ai/events/STH_nomads.7005.md) (`STH_nomads.7005`)

## Flags set by this event

`nomad_migration_toast_recent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
