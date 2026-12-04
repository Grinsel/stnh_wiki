# Contact Lost

- **Type:** Event
- **ID:** `operation.5000`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5000](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Contact Lost (text key `operation.5000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Spymaster \[from.spynetwork.leader.GetName\] reports having lost contact with \[from.spynetwork.leader.GetHisHer\] operatives on active deployment in the \[from.spynetwork.target.GetName\]. They have missed a number of their most recent, scheduled check-ins.

In accordance with standard procedure, we must now decide whether or not to track down our own operatives.

## Trigger Conditions

The event can only fire if:

- The source exists
- Is not a Gestalt Consciousness

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
- Set country flag *"recent_op_contact_lost"* (600 days)

## Options (3)

1. Find our operatives.
2. Disavow.
3. Call in our local Asset.

## Option 1 of 3: Find our operatives.

Button text key: `operation.5000.a`

**Tooltip:** *Pauses Operation \[from.GetName\] for about a month. Our chances of success depend on the target's Encryption level.* (key `operation.5000.a.tooltip`)

### Requires

The option can only be picked if:

- **The source -> Spynetwork:**
  - Has Available Spy Power: at least 10

### Effects

- **The source -> Spynetwork:**
  - -10 Add Spy Network Level
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **8:**
      - Trigger event [operation.5001](https://www.stnewhorizons.org/ai/events/operation.5001.md) after 34 days
    - **2:**
      - **Modifier:**
        - `factor = 2`
        - **The source:**
          - Has Espionage Category: Sabotage OR Has Espionage Category: Provocation
      - **Modifier:**
        - `factor = 4`
        - **The source -> Target:**
          - **Relative Encryption Decryption:**
            - **Target:** root
            - Value: more than 1.2
      - Trigger event [operation.5002](https://www.stnewhorizons.org/ai/events/operation.5002.md) after 34 days
      - **The source -> Target:**
        - **If the following is true:**
          - **Any Spynetwork:**
            - **The owner:**
              - Is the same as The previous scope
            - **Target:**
              - Is the same as The root scope
        - **Then do:**
          - Set country flag *"espionage_caught_spies"* (20 days)
          - Trigger event [espionage.1040](https://www.stnewhorizons.org/ai/events/espionage.1040.md) after 15 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x10)** if
  - **The source -> Spynetwork:**
    - Has Available Spy Power: more than 40

### Triggers events

- [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- [Contact Re-Established](https://www.stnewhorizons.org/ai/events/operation.5001.md) (`operation.5001`)
- [Contact Confirmed Lost](https://www.stnewhorizons.org/ai/events/operation.5002.md) (`operation.5002`)

### Flags set

`espionage_caught_spies`

## Option 2 of 3: Disavow.

Button text key: `DISAVOW`

**Tooltip:** *Silently cancel this operation. Any unspent Assets will not be consumed.* (key `operation.5000.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The root scope:**
    - Set country flag *"has_disavowed_operative"* (36000 days)
    - Set country flag *"burn_notice_achievement"*
  - **The source:**
    - Set Espionage Operation Progress Locked: **no**
    - Destroy Espionage Operation: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x20)** if
  - **The source -> Target:**
    - **Relative Encryption Decryption:**
      - **Target:** root
      - Value: fewer than 1

### Flags set

`burn_notice_achievement`, `has_disavowed_operative`

## Option 3 of 3: Call in our local Asset.

Button text key: `operation.5000.c`

### Shows if

The option is only shown if:

- **The source:**
  - **Any one of:**
    - Has Espionage Asset: Clerk
    - Has Espionage Asset: Attache
    - Has Espionage Asset: Newscaster
    - Has Espionage Asset: Synapse Drone
    - Has Espionage Asset: Resource Distribution Node
    - Has Espionage Asset: Coordination System
    - Has Espionage Asset: Logistics System

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- **The source:**
  - **Locked Random List:**
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has Espionage Asset: Clerk
      - **Modifier:**
        - `factor = 10`
        - Has Espionage Category: Subterfuge OR Has Espionage Category: Diplomacy
      - Destroy Espionage Asset: Clerk
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has Espionage Asset: Attache
      - **Modifier:**
        - `factor = 10`
        - Has Espionage Category: Sabotage OR Has Espionage Category: Diplomacy
      - Destroy Espionage Asset: Attache
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has Espionage Asset: Newscaster
      - **Modifier:**
        - `factor = 10`
        - Has Espionage Category: Manipulation OR Has Espionage Category: Diplomacy
      - Destroy Espionage Asset: Newscaster
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has Espionage Asset: Synapse Drone
      - **Modifier:**
        - `factor = 10`
        - Has Espionage Category: Subterfuge OR Has Espionage Category: Government
      - Destroy Espionage Asset: Synapse Drone
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has Espionage Asset: Resource Distribution Node
      - **Modifier:**
        - `factor = 10`
        - Has Espionage Category: Manipulation OR Has Espionage Category: Economy
      - Destroy Espionage Asset: Resource Distribution Node
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has Espionage Asset: Coordination System
      - **Modifier:**
        - `factor = 10`
        - Has Espionage Category: Subterfuge OR Has Espionage Category: Government
      - Destroy Espionage Asset: Coordination System
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has Espionage Asset: Logistics System
      - **Modifier:**
        - `factor = 10`
        - Has Espionage Category: Subterfuge OR Has Espionage Category: Economy
      - Destroy Espionage Asset: Logistics System
- ***Behind the scenes:***
  - Trigger event [operation.5001](https://www.stnewhorizons.org/ai/events/operation.5001.md) after 4 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`

### Triggers events

- [Contact Re-Established](https://www.stnewhorizons.org/ai/events/operation.5001.md) (`operation.5001`)

## Triggers (3)

Events this event fires:

- [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`) - from option 1
- [Contact Re-Established](https://www.stnewhorizons.org/ai/events/operation.5001.md) (`operation.5001`) - from option 1, option 3
- [Contact Confirmed Lost](https://www.stnewhorizons.org/ai/events/operation.5002.md) (`operation.5002`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Contact Lost](https://www.stnewhorizons.org/ai/events/operation.5000.md) (`operation.5000`) <- **this event**

## Flags set by this event

`burn_notice_achievement`, `espionage_caught_spies`, `has_disavowed_operative`, `recent_op_contact_lost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
