# \[fromfrom.target.GetAdj\] Research Secured

- **Type:** Event
- **ID:** `operation.1026`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.1026](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.1026)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** \[fromfrom.target.GetAdj\] Research Secured (text key `operation.1026.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Our infiltration attempt in the \[fromfrom.target.GetName\] has proceeded flawlessly so far.

A single operative has gained access to the interior of a remote research facility via its utility ducts, having slowly wound their way to a restricted-access terminal for the \[fromfrom.target.GetName\] central repository. A complex series of electronic blinds and bluffs has exposed the research database for just long enough to make our move. \[fromfrom.target.GetAdj\] security will clamp down tightly after we're done here.

**Condition** (this text is used if):

- **The source's source:**
  - Has Espionage Operation Flag: Steal Tech Theft
  - Has Espionage Operation Flag: Smooth Exit

## Description variant 2 of 4

Our infiltration of \[fromfrom.target.GetAdj\] science has succeeded, however some of our operatives now appear to be at risk.

They sought access to the interior of a remote research facility via its utility ducts, intending to reach a restricted-access terminal at its core. When they accessed the \[fromfrom.target.GetName\] central repository, however, an alarm was tripped.

The research data we desired has already been extracted, but our team's escape plans have been thrown into disarray. Security is coming down hard; we must carefully and promptly consider our next move.

**Condition** (this text is used if):

- **The source's source:**
  - Has Espionage Operation Flag: Steal Tech Theft
  - **Not:** Has Espionage Operation Flag: Smooth Exit

## Description variant 3 of 4

Our infiltration attempt in the \[fromfrom.target.GetName\] has proceeded flawlessly so far. Our operative's cover held throughout, and although the \[fromfrom.target.GetSpeciesName\] exercised reasonable security: the trust we manufactured was just sufficient to grant us our window of opportunity.

A complex series of electronic blinds and bluffs has exposed the research database for just long enough to make our move. \[fromfrom.target.GetAdj\] security will clamp down tightly after we're done here.

**Condition** (this text is used if):

- **The source's source:**
  - **Not:** Has Espionage Operation Flag: Steal Tech Theft
  - Has Espionage Operation Flag: Smooth Exit

## Description variant 4 of 4

Our infiltration of \[fromfrom.target.GetAdj\] science has succeeded, however some of our operatives now appear to be at risk. Our lead operative's cover held long enough to complete their extraction, but their credentials have now been exposed as false. \[fromfrom.target.GetAdj\] security has been alerted to their presence.

The research data we desired has already been extracted, but our team's escape plans have been thrown into disarray. Security is coming down hard; we must carefully and promptly consider our next move.

**Condition** (this text is used if):

- **The source's source:**
  - **None of the following:**
    - Has Espionage Operation Flag: Steal Tech Theft
    - Has Espionage Operation Flag: Smooth Exit

## Trigger Conditions

The event can only fire if:

- The source's source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Can Copy Random Tech From:**
    - Who: Fromfrom.Target
- **Then do:**
  - **The source's source:**
    - Set Espionage Operation Flag: Reward Tech
  - **Randomly choose one of:**
    - **1:**
      - **Modifier:**
        - `factor = 3`
        - **The root scope:**
          - **Relative Encryption Decryption:**
            - **Target:** fromfrom.target
            - Value: more than 1.6
      - **Modifier:**
        - `factor = 0`
        - **The source's source:**
          - **None of these:**
            - Has Espionage Operation Flag: Smooth Exit
            - Has Espionage Asset Subterfuge: **yes**
            - Has Espionage Asset Technology: **yes**
      - **The source's source:**
        - Set Espionage Operation Flag: Reward Extra
    - **5:**

## Options (5)

1. That will do. Mission accomplished.
2. Retrieve as many of our operatives as possible.
3. Sabotage whatever we leave behind.
4. Give us backdoor-access to their future research.
5. This is an ideal opportunity to seize more!

## Option 1 of 5: That will do. Mission accomplished.

Button text key: `operation.1026.a.smooth`

### Shows if

The option is only shown if:

- **The source's source:**
  - Has Espionage Operation Flag: Smooth Exit

### Effects

- **The source's source -> Spynetwork:**
  - -20 Add Spy Network Level

## Option 2 of 5: Retrieve as many of our operatives as possible.

Button text key: `operation.1026.a.messy`

### Shows if

The option is only shown if:

- **The source's source:**
  - **Not:** Has Espionage Operation Flag: Smooth Exit

### Effects

- **The source's source -> Spynetwork:**
  - -30 Add Spy Network Level

## Option 3 of 5: Sabotage whatever we leave behind.

This button text is used if:

- **The source's source:**
  - Has Espionage Operation Flag: Smooth Exit

Button text: Sabotage whatever we leave behind. (key `operation.1026.b.smooth`)

**Tooltip:** *\[fromfrom.target.GetName\]: Afflicted by Research Sabotaged for 1 year.* (key `operation.1026.b.tooltip`)

### Requires

The option can only be picked if:

- The source's source -> Target exists
- **The source's source -> Target:**
  - **Not:** Has active modifier **Research Sabotaged**

### Shows if

The option is only shown if:

- **The source's source:**
  - Has Espionage Asset: Hacker OR Has Espionage Asset: Memory Cache

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- ***Behind the scenes:***
  - **The source's source -> Target:**
    - Trigger event [operation.1030](https://www.stnewhorizons.org/ai/events/operation.1030.md)
- **The root scope:**
  - Tiny Fixed Influence Cost: **yes**
- **The source's source:**
  - **If the following is true:**
    - Has Espionage Operation Flag: Smooth Exit
  - **Then do:**
    - **Spynetwork:**
      - -30 Add Spy Network Level
  - **Otherwise:**
    - **Spynetwork:**
      - -40 Add Spy Network Level
  - Destroy Espionage Asset Sabotage: **yes**

### Triggers events

- [Research Sabotaged!](https://www.stnewhorizons.org/ai/events/operation.1030.md) (`operation.1030`)

## Option 4 of 5: Give us backdoor-access to their future research.

Button text key: `operation.1026.c`

### Requires

The option can only be picked if:

- **Not:** Has active modifier **Research Backdoor**

### Shows if

The option is only shown if:

- **The root scope:**
  - **Relative Encryption Decryption:**
    - **Target:** fromfrom.target
    - Value: more than 1.4
- **The source's source:**
  - Has Espionage Asset Subterfuge: OR Has Espionage Asset Technology:

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- **The root scope:**
  - Apply modifier **"Research Backdoor"** for 720 days
- **The source's source:**
  - **If the following is true:**
    - Has Espionage Operation Flag: Smooth Exit
  - **Then do:**
    - **Spynetwork:**
      - -20 Add Spy Network Level
  - **Otherwise:**
    - **Spynetwork:**
      - -30 Add Spy Network Level
  - **If the following is true:**
    - Has Espionage Asset Technology: **yes**
  - **Then do:**
    - Destroy Espionage Asset Technology: **yes**
  - **Otherwise, if:**
    - Has Espionage Asset Subterfuge: **yes**
  - **Then do:**
    - Destroy Espionage Asset Subterfuge: **yes**

## Option 5 of 5: This is an ideal opportunity to seize more!

Button text key: `operation.1026.d`

**Tooltip:** *An additional technology is made available for research, as well as the item we have attained.* (key `operation.1026.d.tooltip`)

### Shows if

The option is only shown if:

- **The source's source:**
  - Has Espionage Operation Flag: Reward Extra
  - **Can Copy Random Tech From:**
    - Who: Fromfrom.Target

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- **The root scope:**
  - **Copy Random Tech From:**
    - Who: Fromfrom.Target
    - +0.1 Progress
- **The source's source:**
  - **If the following is true:**
    - Has Espionage Asset Technology: **yes**
  - **Then do:**
    - Destroy Espionage Asset Technology: **yes**
  - **Otherwise, if:**
    - Has Espionage Asset Subterfuge: **yes**
  - **Then do:**
    - Destroy Espionage Asset Subterfuge: **yes**
  - **Spynetwork:**
    - -30 Add Spy Network Level

## After Effects

Executed after the player has picked an option (whichever it is):

- *We must wait at least 6 years before attempting another breach on their research facilities.*
- Set country flag *"recently_stole_technology"* (2160 days)
- **If the following is true:**
  - **Can Copy Random Tech From:**
    - Who: Fromfrom.Target
- **Then do:**
  - **Locked Random List:**
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **None of the following:**
          - **Can Copy Random Tech From:**
            - Who: Fromfrom.Target
            - Area: Physics
      - **Copy Random Tech From:**
        - Who: Fromfrom.Target
        - Area: Physics
        - +0.3 Progress
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **None of the following:**
          - **Can Copy Random Tech From:**
            - Who: Fromfrom.Target
            - Area: Society
      - **Copy Random Tech From:**
        - Who: Fromfrom.Target
        - Area: Society
        - +0.3 Progress
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **None of the following:**
          - **Can Copy Random Tech From:**
            - Who: Fromfrom.Target
            - Area: Engineering
      - **Copy Random Tech From:**
        - Who: Fromfrom.Target
        - Area: Engineering
        - +0.3 Progress
- **Otherwise:**
  - Gain Engineering Research +1000
  - Gain Physics Research +1000
  - Gain Society Research +1000
- ***Behind the scenes:***
  - **If the following is true:**
    - **The owner:**
      - **Not:** Country flag *"operation_complete_steal_technology"* is set
  - **Then do:**
    - **The owner:**
      - Set variable *"tinker_tailor_soldier_blorg_achievement_count"* = 1
      - Set country flag *"operation_complete_steal_technology"*
- Destroy Espionage Operation: Fromfrom

## Triggered By (1)

Events that fire this event:

- [`operation.1025`](https://www.stnewhorizons.org/ai/events/operation.1025.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Research Sabotaged!](https://www.stnewhorizons.org/ai/events/operation.1030.md) (`operation.1030`) - from option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`operation.1025`](https://www.stnewhorizons.org/ai/events/operation.1025.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`operation.1025`](https://www.stnewhorizons.org/ai/events/operation.1025.md)
- depth 1: [\[fromfrom.target.GetAdj\] Research Secured](https://www.stnewhorizons.org/ai/events/operation.1026.md) (`operation.1026`) <- **this event**
- depth 2: [Research Sabotaged!](https://www.stnewhorizons.org/ai/events/operation.1030.md) (`operation.1030`)

## Flags set by this event

`operation_complete_steal_technology`, `recently_stole_technology`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
