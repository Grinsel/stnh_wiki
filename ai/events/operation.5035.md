# Snuffed Out

- **Type:** Event
- **ID:** `operation.5035`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5035](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5035)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Snuffed Out (text key `operation.5035.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_cover_blown` ([image](https://www.stnewhorizons.org/pictures/cover_blown.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Spymaster \[from.spynetwork.leader.GetName\] reports that our team of operatives near the \[snuffedout_country.GetName\] has missed a number of checkpoints. Given the nature of this operation, we had already anticipated them being unable to maintain frequent contact. However, our $role_spymaster$ is regrettably confident that by now, the team has been lost.

Operation \[from.GetName\] may be rescued if we can successfully cover our tracks, pitting our Codebreaking against \[snuffedout_country.GetAdj\] Encryption.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - **Any one of:**
    - Has Espionage Category: Sabotage
    - Has Espionage Category: Provocation
    - **Target:**
      - **Any one of:**
        - Has valid civic: **Fanatic Purifiers**
        - Has origin **Necrophage**
        - **All of:**
          - Is a Gestalt Consciousness
          - **None of these:**
            - Has valid civic: **Empath**
            - Has valid civic: **Rogue Servitor**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
  - **Target:**
    - Remember this as target *"snuffedout_country"*
- Set country flag *"recent_op_snuffed_out"* (600 days)

## Options (2)

1. Make it so.
2. Disavow.

## Option 1 of 2: Make it so.

Button text key: `MAKE_IT_SO`

**Tooltip:** *Pauses Operation \[from.GetName\] for about a month. There is a medium-to-low chance our actions will go unnoticed, depending on our target's Encryption. Success is more likely if we have an Asset assigned to this Operation, sharing the same secondary category.* (key `operation.5035.a.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 20
- **The source -> Spynetwork:**
  - Has Available Spy Power: at least 5

### Effects

- Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **1:**
      - **Modifier:**
        - `factor = 6`
        - **The source:**
          - Has Espionage Asset Matching Operation Theme: **yes**
      - Trigger event [operation.5036](https://www.stnewhorizons.org/ai/events/operation.5036.md) after 32 days
    - **1:**
      - **Modifier:**
        - `factor = 3`
        - **The source -> Target:**
          - **Relative Encryption Decryption:**
            - **Target:** root
            - Value: at least 1.6
      - **Modifier:**
        - `factor = 2`
        - **The source -> Target:**
          - **Relative Encryption Decryption:**
            - **Target:** root
            - Value: more than 1.3
          - **Relative Encryption Decryption:**
            - **Target:** root
            - Value: fewer than 1.6
      - **Modifier:**
        - `factor = 0.3`
        - **The source -> Target:**
          - **Relative Encryption Decryption:**
            - **Target:** root
            - Value: fewer than 0.85
      - Trigger event [operation.5037](https://www.stnewhorizons.org/ai/events/operation.5037.md) after 20 days
      - **The source -> Target:**
        - Trigger event [espionage.1070](https://www.stnewhorizons.org/ai/events/espionage.1070.md) after 20 days
- **The source:**
  - **Spynetwork:**
    - -5 Add Spy Network Level
  - **If the following is true:**
    - Has Espionage Asset Matching Operation Theme: **yes**
  - **Then do:**
    - **Depending on:**
      - Trigger: Has Espionage Category
      - **Diplomacy:**
        - Destroy Espionage Asset Diplomacy: **yes**
      - **Economy:**
        - Destroy Espionage Asset Economy: **yes**
      - **Government:**
        - Destroy Espionage Asset Government: **yes**
      - **Military:**
        - Destroy Espionage Asset Military: **yes**
      - **Technology:**
        - Destroy Espionage Asset Technology: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x8)** if
  - **The source:**
    - **Any one of:**
      - Has Espionage Asset Matching Operation Theme: **yes**
      - **Target:**
        - **Relative Encryption Decryption:**
          - **Target:** root
          - Value: fewer than 0.85

### Triggers events

- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- [Successful Cover-Up](https://www.stnewhorizons.org/ai/events/operation.5036.md) (`operation.5036`)
- [Operation Exposed](https://www.stnewhorizons.org/ai/events/operation.5037.md) (`operation.5037`)

## Option 2 of 2: Disavow.

Button text key: `DISAVOW`

**Tooltip:** *Cancels Operation \[from.GetName\]. There is a high chance our actions will go unnoticed, depending on the target's Encryption. Success is more likely if we have an Asset assigned to this Operation, sharing the same primary category.* (key `operation.5035.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The root scope:**
    - Set country flag *"burn_notice_achievement"*
  - **Locked Random List:**
    - **4:**
      - **Modifier:**
        - `factor = 0.2`
        - **The source -> Target:**
          - **Relative Encryption Decryption:**
            - **Target:** root
            - Value: more than 1.4
      - **Modifier:**
        - `factor = 1.5`
        - **The source:**
          - Has Espionage Asset Matching Operation Category: **yes**
      - **The root scope:**
        - Set country flag *"has_disavowed_operative"* (36000 days)
    - **1:**
      - **The source -> Target:**
        - Trigger event [espionage.1070](https://www.stnewhorizons.org/ai/events/espionage.1070.md)
- **The source:**
  - **If the following is true:**
    - Has Espionage Asset Matching Operation Category: **yes**
  - **Then do:**
    - **Depending on:**
      - Trigger: Has Espionage Category
      - **Manipulation:**
        - Destroy Espionage Asset Manipulation: **yes**
      - **Provocation:**
      - **Sabotage:**
        - Destroy Espionage Asset Sabotage: **yes**
      - **Subterfuge:**
        - Destroy Espionage Asset Subterfuge: **yes**
  - Set Espionage Operation Progress Locked: **no**
  - Destroy Espionage Operation: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x8)** if
  - **The root scope:**
    - **Relative Encryption Decryption:**
      - **Target:** from.target
      - Value: fewer than 1

### Triggers events

- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)

### Flags set

`burn_notice_achievement`, `has_disavowed_operative`

## Triggers (3)

Events this event fires:

- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`) - from option 1, option 2
- [Successful Cover-Up](https://www.stnewhorizons.org/ai/events/operation.5036.md) (`operation.5036`) - from option 1
- [Operation Exposed](https://www.stnewhorizons.org/ai/events/operation.5037.md) (`operation.5037`) - from option 1

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- depth 2: [Snuffed Out](https://www.stnewhorizons.org/ai/events/operation.5035.md) (`operation.5035`) <- **this event**

## Flags set by this event

`burn_notice_achievement`, `has_disavowed_operative`, `recent_op_snuffed_out`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
