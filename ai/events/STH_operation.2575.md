# \[target_country.GetAdj\] Operations Disrupted

- **Type:** Event
- **ID:** `STH_operation.2575`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2575](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2575)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** \[target_country.GetAdj\] Operations Disrupted (text key `STH_operation.2575.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

Our counter-intelligence operation against the \[target_country.GetName\] was a huge success! Spymaster \[fromfrom.spynetwork.leader.GetName\] was able to arrest many of the identified agents in a series of coordinated operations across the \[Root.GetName\]. Their operations have been significantly disrupted as a result of our efforts.

**Condition** (this text is used if):

- **The source's source:**
  - Has Espionage Operation Flag: Counter Spy Security
  - Has Espionage Operation Flag: Smooth Exit

## Description variant 2 of 6

Spymaster \[fromfrom.spynetwork.leader.GetName\] was able to arrest many of the identified agents in a series of staged operations, disrupting the \[target_country.GetAdj\] spy network within our borders. Unfortunately, despite the efforts of our intelligence agents, a number of \[target_country.GetAdj\] spies managed to evade our capture and have fled our reach.

**Condition** (this text is used if):

- **The source's source:**
  - Has Espionage Operation Flag: Counter Spy Security
  - **Not:** Has Espionage Operation Flag: Smooth Exit

## Description variant 3 of 6

Our operation against the \[target_country.GetName\] was a huge success! Spymaster \[fromfrom.spynetwork.leader.GetName\] was able to identify a key asset and was able to flip it to our purposes, compromising a key portion of the \[target_country.GetAdj\] spy network.

**Condition** (this text is used if):

- **The source's source:**
  - Has Espionage Operation Flag: Counter Spy Asset
  - Has Espionage Operation Flag: Smooth Exit

## Description variant 4 of 6

Spymaster \[fromfrom.spynetwork.leader.GetName\] was able to identify a key asset in the \[target_country.GetAdj\] spy network. Unfortunately the \[target_country.GetName\] detected our plans and the asset vanished before we could acquire it for ourselves.

While the operation did not go as planned, the loss of this asset will still result in a major setback in their efforts against us.

**Condition** (this text is used if):

- **The source's source:**
  - Has Espionage Operation Flag: Counter Spy Asset
  - **Not:** Has Espionage Operation Flag: Smooth Exit

## Description variant 5 of 6

Our operation against the \[target_country.GetName\] was a huge success! Our agents have begun feeding the \[target_country.GetAdj\] spy network false information, allowing our operatives to manipulate their network and disrupt their operations against us, setting them back years.

**Condition** (this text is used if):

- **The source's source:**
  - Has Espionage Operation Flag: Counter Spy Feed
  - Has Espionage Operation Flag: Smooth Exit

## Description variant 6 of 6

Our agents have begun feeding the \[target_country.GetAdj\] spy network false information, allowing our operatives to manipulate their network. Unfortunately, the \[target_country.GetName\] have begun to suspect that some of their informants have been compromised.

**Condition** (this text is used if):

- **The source's source:**
  - Has Espionage Operation Flag: Counter Spy Feed
  - **Not:** Has Espionage Operation Flag: Smooth Exit

## Trigger Conditions

The event can only fire if:

- The source's source exists

## Options (3)

1. Excellent.
2. Keep at it.
3. OK

## Option 1 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **The source's source:**
  - Has Espionage Operation Flag: Smooth Exit

### Effects

- **If the following is true:**
  - **Not:** Has adopted tradition **Information Security**
- **Then do:**
  - **The source's source -> Spynetwork:**
    - **Add Spy Network Level On Success Effect:**
      - -10 VALUE
- **If the following is true:**
  - **The source's source:**
    - Has Espionage Operation Flag: Counter Spy Security
- **Then do:**
  - **Target "target spynetwork":**
    - Apply modifier **"Recent Arrests"** for 3600 days
    - -40 Add Spy Network Level
- **Otherwise, if:**
  - **The source's source:**
    - Has Espionage Operation Flag: Counter Spy Asset
- **Then do:**
  - **The source's source:**
    - Espionage Sabotage Random Asset: **yes**
    - **If the following is true:**
      - **Target:**
        - Has authority type **Hive Mind**
    - **Then do:**
      - Espionage Create Asset Hive: **yes**
    - **Otherwise, if:**
      - **Target:**
        - Has authority type **Machine Intelligence**
    - **Then do:**
      - Espionage Create Asset Machine: **yes**
    - **Otherwise:**
      - Espionage Create Asset Regular: **yes**
  - **Target "target spynetwork":**
    - Apply modifier **"Compromised Operative"** for 3600 days
    - -10 Add Spy Network Level
  - **Target "target country":**
    - Set country flag *"asset_destroyed"*
- **Otherwise, if:**
  - **The source's source:**
    - Has Espionage Operation Flag: Counter Spy Feed
- **Then do:**
  - **Target "target spynetwork":**
    - Apply modifier **"Compromised Informant"** for 3600 days
    - -10 Add Spy Network Level

### Flags set

`asset_destroyed`

## Option 2 of 3: Keep at it.

Button text key: `STH_operation.2575.b`

### Shows if

The option is only shown if:

- **The source's source:**
  - Has Espionage Operation Flag: Smooth Exit
  - Has Espionage Asset Subterfuge: **yes**
- **Any one of:**
  - **Any Espionage Operation:**
    - **The owner:**
      - Is the same as Target "target country"
    - **Target:**
      - Is the same as ROOT
  - **Target "target country":**
    - **Any Spynetwork:**
      - **The owner:**
        - Is the same as Target "target country"
      - **Target:**
        - Is the same as The root scope
      - Has active modifier **Sleeper Cells**

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- **If the following is true:**
  - **Not:** Has adopted tradition **Information Security**
- **Then do:**
  - **The source's source -> Spynetwork:**
    - **Add Spy Network Level On Success Effect:**
      - -10 VALUE
- **The source's source:**
  - Destroy Espionage Asset Subterfuge: **yes**
- ***Behind the scenes:***
  - **If the following is true:**
    - **Any Espionage Operation:**
      - **The owner:**
        - Is the same as Target "target country"
      - **Target:**
        - Is the same as ROOT
  - **Then do:**
    - *Our agents have discovered an operation in progress.*
    - **Random Espionage Operation:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "target country"
        - **Target:**
          - Is the same as ROOT
      - Remember this as target *"target_operation"*
      - Set Espionage Operation Progress Locked: **yes**
    - **Target "target country":**
      - Set country flag *"operation_compromised"*
  - **Otherwise:**
    - *Our operatives have discovered \[target_country.GetAdj\] sleeper agents.*
    - **Target "target country":**
      - **Pick a random spy network:**
        - **Where:**
          - **The owner:**
            - Is the same as Target "target country"
          - **Target:**
            - Is the same as The root scope
          - Has active modifier **Sleeper Cells**
        - Remove modifier **"Sleeper Cells"**
    - **Target "target country":**
      - Set country flag *"sleeper_cell_compromised"*
  - **Target "target country":**
    - Set country flag *"espionage_caught_spies"* (20 days)
  - **If the following is true:**
    - **Any Spynetwork:**
      - **The owner:**
        - Is the same as The root scope
      - **Target:**
        - Is the same as Target "target country"
      - Is Spynetwork Level: more than 5
    - **Not:** Country flag *"recently_received_espionage_asset"* is set
  - **Then do:**
    - Trigger event [espionage.1040](https://www.stnewhorizons.org/ai/events/espionage.1040.md) after 15 days
- **If the following is true:**
  - **The source's source:**
    - Has Espionage Operation Flag: Counter Spy Security
- **Then do:**
  - **Target "target spynetwork":**
    - Apply modifier **"Recent Arrests"** for 3600 days
    - -40 Add Spy Network Level
- **Otherwise, if:**
  - **The source's source:**
    - Has Espionage Operation Flag: Counter Spy Asset
- **Then do:**
  - **The source's source:**
    - Espionage Sabotage Random Asset: **yes**
    - **If the following is true:**
      - **Target:**
        - Has authority type **Hive Mind**
    - **Then do:**
      - Espionage Create Asset Hive: **yes**
    - **Otherwise, if:**
      - **Target:**
        - Has authority type **Machine Intelligence**
    - **Then do:**
      - Espionage Create Asset Machine: **yes**
    - **Otherwise:**
      - Espionage Create Asset Regular: **yes**
  - **Target "target spynetwork":**
    - Apply modifier **"Compromised Operative"** for 3600 days
    - -10 Add Spy Network Level
  - **Target "target country":**
    - Set country flag *"asset_destroyed"*
- **Otherwise, if:**
  - **The source's source:**
    - Has Espionage Operation Flag: Counter Spy Feed
- **Then do:**
  - **Target "target spynetwork":**
    - Apply modifier **"Compromised Informant"** for 3600 days
    - -10 Add Spy Network Level

### Triggers events

- [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)

### Flags set

`asset_destroyed`, `espionage_caught_spies`, `operation_compromised`, `sleeper_cell_compromised`

## Option 3 of 3: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- **The source's source:**
  - **Not:** Has Espionage Operation Flag: Smooth Exit

### Effects

- **The source's source -> Spynetwork:**
  - **Add Spy Network Level On Success Effect:**
    - -15 VALUE
- **If the following is true:**
  - **The source's source:**
    - Has Espionage Operation Flag: Counter Spy Security
- **Then do:**
  - **Target "target spynetwork":**
    - Apply modifier **"Recent Arrests"** for 3600 days
    - -20 Add Spy Network Level
- **Otherwise, if:**
  - **The source's source:**
    - Has Espionage Operation Flag: Counter Spy Asset
- **Then do:**
  - **The source's source:**
    - Espionage Sabotage Random Asset: **yes**
  - **Target "target spynetwork":**
    - Apply modifier **"Compromised Operative"** for 3600 days
  - **Target "target country":**
    - Set country flag *"asset_destroyed"*
- **Otherwise, if:**
  - **The source's source:**
    - Has Espionage Operation Flag: Counter Spy Feed
- **Then do:**
  - **Target "target spynetwork":**
    - Apply modifier **"Compromised Informant"** for 3600 days

### Flags set

`asset_destroyed`

## After Effects

Executed after the player has picked an option (whichever it is):

- *We must wait at least 6 years before attempting another operation against the \[target_country.GetName\].*
- Set country flag *"recent_counter_spy"* (2160 days)
- **The source's source -> Spynetwork:**
  - **Set Saved Date:**
    - Key: Recent Counter Spy
    - +2160 Days From Present
    - +2160 Expires
- **Target "target country":**
  - Trigger event [STH_operation.2576](https://www.stnewhorizons.org/ai/events/STH_operation.2576.md)
- Destroy Espionage Operation: Fromfrom

## Triggered By (1)

Events that fire this event:

- [`STH_operation.2574`](https://www.stnewhorizons.org/ai/events/STH_operation.2574.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`) - from option 2
- [Operations Disrupted](https://www.stnewhorizons.org/ai/events/STH_operation.2576.md) (`STH_operation.2576`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [\[target_country.GetAdj\] Operations Disrupted](https://www.stnewhorizons.org/ai/events/STH_operation.2575.md) (`STH_operation.2575`) <- **this event**

## Flags set by this event

`asset_destroyed`, `espionage_caught_spies`, `operation_compromised`, `recent_counter_spy`, `sleeper_cell_compromised`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
