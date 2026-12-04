# Multi-Phasic Force Fields

- **Type:** Event
- **ID:** `operation.5015`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5015](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5015)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Multi-Phasic Force Fields (text key `operation.5015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

We are losing contact with our operatives as they enter steadily more secure areas in the \[from.target.GetName\]. There is a chance we could lose our presence there altogether. These interruptions are likely caused by sloppy \[from.target.GetAdj\] shielding technology putting out noisy interference.

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
- Set country flag *"recent_op_multiphasic_interference"* (600 days)

## Options (2)

1. We shall have to try and adapt.
2. Turn their own hardware against them.

## Option 1 of 2: We shall have to try and adapt.

Button text key: `operation.5015.a`

**Tooltip:** *We may succeed or suffer operational setbacks, depending somewhat on our relative technology level.* (key `operation.5015.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - **Modifier:**
        - `factor = 1.5`
        - Relative power: \[{"who":"from.target"},{"category":"technology"},{"value":{"\>":"equivalent"}}\]
      - **Modifier:**
        - `factor = 1.5`
        - **The source -> Target:**
          - **Relative Encryption Decryption:**
            - **Target:** from
            - Value: at most 0.8
      - **The source:**
        - Set Espionage Operation Progress Locked: **no**
    - **2:**
      - **Modifier:**
        - `factor = 0.5`
        - Relative power: \[{"who":"from.target"},{"category":"technology"},{"value":{"\>":"superior"}}\]
      - **The source:**
        - Set Espionage Operation Progress Locked: **no**
        - Apply modifier **"Multi-Phasic Interference"** for -1 days
    - **1:**
      - Trigger event [operation.5016](https://www.stnewhorizons.org/ai/events/operation.5016.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [Multi-Phasic Force Fields](https://www.stnewhorizons.org/ai/events/operation.5016.md) (`operation.5016`)

## Option 2 of 2: Turn their own hardware against them.

Button text key: `operation.5015.b`

**Tooltip:** *Expending our Spy Network Asset will allow progress to resume.* (key `tooltip_espionage_asset_guaranteed_resume`)

### Shows if

The option is only shown if:

- **The source:**
  - **Any one of:**
    - Has Espionage Category: Manipulation AND Has Espionage Asset Manipulation:
    - Has Espionage Category: Sabotage AND Has Espionage Asset Sabotage:
    - Has Espionage Category: Subterfuge AND Has Espionage Asset Subterfuge:

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- **The source:**
  - **If the following is true:**
    - Has Espionage Category: Manipulation
  - **Then do:**
    - **Spynetwork:**
      - Destroy Espionage Asset Manipulation: **yes**
  - **Otherwise, if:**
    - Has Espionage Category: Sabotage
  - **Then do:**
    - **Spynetwork:**
      - Destroy Espionage Asset Sabotage: **yes**
  - **Otherwise, if:**
    - Has Espionage Category: Subterfuge
  - **Then do:**
    - **Spynetwork:**
      - Destroy Espionage Asset Subterfuge: **yes**
  - ***Behind the scenes:***
    - Set Espionage Operation Progress Locked: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

## Triggers (1)

Events this event fires:

- [Multi-Phasic Force Fields](https://www.stnewhorizons.org/ai/events/operation.5016.md) (`operation.5016`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Multi-Phasic Force Fields](https://www.stnewhorizons.org/ai/events/operation.5016.md) (`operation.5016`)
- depth 4: [Multi-Phasic Force Fields](https://www.stnewhorizons.org/ai/events/operation.5015.md) (`operation.5015`) <- **this event**

## Flags set by this event

`recent_op_multiphasic_interference`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
