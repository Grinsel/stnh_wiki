# Remove Criminal Organsation

- **Type:** Event
- **ID:** `STH_operation.3023`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.3023](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.3023)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Remove Criminal Organsation (text key `STH_operation.3023.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:corp_planet_target`
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

We have successfully expelled a \[from.from.target.GetAdj\] branch office on \[corp_planet_target.GetName\]! The \[from.from.target.GetName\] of course objected, but we were prepared for their legal arguments and were able to conclude our operation with minimal resistance. It may take years for the matter to be fully resolved in the courts, but in the mean time, we have the results we wanted.

**Condition** (this text is used if):

- **The source's source:**
  - Has Espionage Operation Flag: Smooth Exit
  - **Target:**
    - Is not a Criminal Syndicate

## Description variant 2 of 4

We have conducted a successful raid on a \[from.from.target.GetAdj\] criminal headquarters on \[corp_planet_target.GetName\]! Several high ranking crime bosses have been arrested, and the rest of their network has fled the \[corp_planet_target.GetPlanetMoon\].

**Condition** (this text is used if):

- **The source's source:**
  - Has Espionage Operation Flag: Smooth Exit
  - **Target:**
    - Is a Criminal Syndicate

## Description variant 3 of 4

The \[from.from.target.GetAdj\] branch office on \[corp_planet_target.GetName\] has proven far more entrenched than expected. Although the \[from.from.target.GetName\] have no legitimate authority to operate within our territories, they have constructed a compelling legal fiction that will take some time for the courts to unravel. We will need to seek alternative methods to root them out.

**Condition** (this text is used if):

- **The source's source:**
  - **Not:** Has Espionage Operation Flag: Smooth Exit
  - **Target:**
    - Is not a Criminal Syndicate

## Description variant 4 of 4

The \[from.from.target.GetAdj\] criminals on \[corp_planet_target.GetName\] have proven far more entrenched than expected. The \[from.from.target.GetName\] were prepared for our raid, and most of the high ranking crime bosses were able to escape. We will need a new plan of action if we are to root them out.

**Condition** (this text is used if):

- **The source's source:**
  - **Not:** Has Espionage Operation Flag: Smooth Exit
  - **Target:**
    - Is a Criminal Syndicate

## Trigger Conditions

The event can only fire if:

- The source's source exists

## Options (5)

1. Excellent.
2. Buy their cooperation.
3. Leave it to Operative.
4. Leave it to Operative.
5. Abandon the Plan.

## Option 1 of 5: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *A branch office on \[corp_planet_target.GetName\] will be removed.* (key `STH_operation.3023.a.tooltip`)

### Shows if

The option is only shown if:

- **The source's source:**
  - Has Espionage Operation Flag: Smooth Exit

### Effects

- **The source's source -> Spynetwork:**
  - **Add Spy Network Level On Success Effect:**
    - -20 VALUE
- ***Behind the scenes:***
  - **Target "corp planet target":**
    - Close Branch Office: **yes**
    - Set planet flag *"criminal_branch_closed_cooldown_planet"* (3600 days)
- ***Behind the scenes:***
  - **The source's source -> Target:**
    - Trigger event [STH_operation.3024](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md)
- **If the following is true:**
  - Has ascension perk **The Weak will Perish**
- **Then do:**
  - Complete Crisis Objective: Crisobj Perform Upsetting Operations

### Triggers events

- [Branch Office Removed!](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md) (`STH_operation.3024`)

### Flags set

`criminal_branch_closed_cooldown_planet`

## Option 2 of 5: Buy their cooperation.

Button text: Buy their cooperation. (key `STH_operation.3023.b`)

This button text is used if:

- **The source's source -> Target:**
  - Is not a Criminal Syndicate

**Tooltip:** *A branch office on \[corp_planet_target.GetName\] will be removed.* (key `STH_operation.3023.a.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 2000

### Shows if

The option is only shown if:

- **The source's source:**
  - **Not:** Has Espionage Operation Flag: Smooth Exit

### Effects

- Gain Energy Credits -2000
- **If the following is true:**
  - **The source's source -> Target:**
    - Is a Criminal Syndicate
- **Then do:**
  - **Target "corp planet target":**
    - Apply modifier **"Rooting Out Criminals"** for 3600 days
- **Otherwise:**
  - ***Behind the scenes:***
    - **The source's source -> Target:**
      - Large Plus Fixed Energy Reward: **yes**
- ***Behind the scenes:***
  - **Target "corp planet target":**
    - Close Branch Office: **yes**
    - Set planet flag *"criminal_branch_closed_cooldown_planet"* (3600 days)
- **The source's source -> Spynetwork:**
  - **Add Spy Network Level On Success Effect:**
    - -30 VALUE
- ***Behind the scenes:***
  - **The source's source -> Target:**
    - Trigger event [STH_operation.3024](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md)
- **If the following is true:**
  - Has ascension perk **The Weak will Perish**
- **Then do:**
  - Complete Crisis Objective: Crisobj Perform Upsetting Operations

### Triggers events

- [Branch Office Removed!](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md) (`STH_operation.3024`)

### Flags set

`criminal_branch_closed_cooldown_planet`

## Option 3 of 5: Leave it to Operative.

Button text key: `STH_operation.3023.c`

**Tooltip:** *A branch office on \[corp_planet_target.GetName\] will be removed.* (key `STH_operation.3023.a.tooltip`)

### Shows if

The option is only shown if:

- **The source's source:**
  - **Not:** Has Espionage Operation Flag: Smooth Exit
  - Has Espionage Asset Economy: **yes**
  - **Target:**
    - Is not a Criminal Syndicate

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- **The source's source:**
  - Destroy Espionage Asset Economy: **yes**
- ***Behind the scenes:***
  - **Target "corp planet target":**
    - Close Branch Office: **yes**
    - Set planet flag *"criminal_branch_closed_cooldown_planet"* (3600 days)
- **The source's source -> Spynetwork:**
  - **Add Spy Network Level On Success Effect:**
    - -30 VALUE
- ***Behind the scenes:***
  - **The source's source -> Target:**
    - Trigger event [STH_operation.3024](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md)
- **If the following is true:**
  - Has ascension perk **The Weak will Perish**
- **Then do:**
  - Complete Crisis Objective: Crisobj Perform Upsetting Operations

### Triggers events

- [Branch Office Removed!](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md) (`STH_operation.3024`)

### Flags set

`criminal_branch_closed_cooldown_planet`

## Option 4 of 5: Leave it to Operative.

Button text key: `STH_operation.3023.c`

**Tooltip:** *A branch office on \[corp_planet_target.GetName\] will be removed.* (key `STH_operation.3023.a.tooltip`)

### Shows if

The option is only shown if:

- **The source's source:**
  - **Not:** Has Espionage Operation Flag: Smooth Exit
  - Has Espionage Asset Criminal: **yes**
  - **Target:**
    - Is a Criminal Syndicate

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- **The source's source:**
  - Destroy Espionage Asset Criminal: **yes**
- ***Behind the scenes:***
  - **Target "corp planet target":**
    - Close Branch Office: **yes**
    - Set planet flag *"criminal_branch_closed_cooldown_planet"* (3600 days)
- **The source's source -> Spynetwork:**
  - **Add Spy Network Level On Success Effect:**
    - -30 VALUE
- ***Behind the scenes:***
  - **The source's source -> Target:**
    - Trigger event [STH_operation.3024](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md)
- **If the following is true:**
  - Has ascension perk **The Weak will Perish**
- **Then do:**
  - Complete Crisis Objective: Crisobj Perform Upsetting Operations

### Triggers events

- [Branch Office Removed!](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md) (`STH_operation.3024`)

### Flags set

`criminal_branch_closed_cooldown_planet`

## Option 5 of 5: Abandon the Plan.

Button text key: `STH_operation.3023.d`

### Shows if

The option is only shown if:

- **The source's source:**
  - **Not:** Has Espionage Operation Flag: Smooth Exit
- **Any one of:**
  - Is player-controlled
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: fewer than 2000

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Espionage Operation: Fromfrom

## Triggered By (1)

Events that fire this event:

- [`STH_operation.3022`](https://www.stnewhorizons.org/ai/events/STH_operation.3022.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Branch Office Removed!](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md) (`STH_operation.3024`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Branch Office Removed!](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md) (`STH_operation.3024`)
- depth 4: [Remove Criminal Organsation](https://www.stnewhorizons.org/ai/events/STH_operation.3023.md) (`STH_operation.3023`) <- **this event**

## Flags set by this event

`criminal_branch_closed_cooldown_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
