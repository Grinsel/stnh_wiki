# Operative Spooked

- **Type:** Event
- **ID:** `operation.5005`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5005](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Operative Spooked (text key `operation.5005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_operative_chase` ([image](https://www.stnewhorizons.org/pictures/operative_chase.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Despite having taken every precaution prescribed in their training, one of our operatives in the \[from.target.GetName\] has raised concerns that their cover may be blown. Apparently this comes at a critical time for Operation \[from.GetName\] - as such, Spymaster \[from.spynetwork.leader.GetName\] requests more resources with which \[from.spynetwork.leader.GetHeShe\] might prevent disruptions further down the line.

## Trigger Conditions

The event can only fire if:

- The source exists
- Is not a Gestalt Consciousness
- **The source -> Target:**
  - Is not a Gestalt Consciousness

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
- Set country flag *"recent_op_operative_spooked"* (600 days)

## Options (6)

1. Such risks are normal. Denied.
2. You shall have your extra resources.
3. Perhaps bribery would be more effective?
4. Perhaps bribery would be more effective?
5. Perhaps bribery would be more effective?
6. Have our Asset handle this problem.

## Option 1 of 6: Such risks are normal. Denied.

Button text key: `operation.5005.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **6:**
    - **4:**
      - **Modifier:**
        - `factor = 0.5`
        - **The source:**
          - **None of these:**
            - Has Espionage Category: Subterfuge
            - Has Espionage Category: Provocation
      - **The source:**
        - Operation Random Events Coverblown: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 2 of 6: You shall have your extra resources.

Button text key: `operation.5005.b`

### Requires

The option can only be picked if:

- **The source -> Spynetwork:**
  - Has Available Spy Power: at least 10

### Effects

- **The source -> Spynetwork:**
  - -10 Add Spy Network Level
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **9:**
    - **1:**
      - **Modifier:**
        - `factor = 3`
        - **The source:**
          - Has Espionage Category: Subterfuge OR Has Espionage Category: Provocation
      - **The source:**
        - Operation Random Events Coverblown: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x10)** if
  - **The source -> Spynetwork:**
    - Is Spynetwork Level: more than 50

## Option 3 of 6: Perhaps bribery would be more effective?

Button text key: `operation.5005.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 800

### Shows if

The option is only shown if:

- **Has Monthly Income:**
  - Resource: Energy Credits
  - Value: at least 40
- **The source -> Target:**
  - **None of these:**
    - Has **Fanatic Xenophobe** ethic
    - Has **Fanatic Authoritarian** ethic

### Effects

- Gain Energy Credits -800

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **Less likely (x0.4)** if
  - **Has Monthly Income:**
    - Resource: Energy Credits
    - Value: fewer than 60

## Option 4 of 6: Perhaps bribery would be more effective?

Button text key: `operation.5005.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 600

### Shows if

The option is only shown if:

- **Has Monthly Income:**
  - Resource: Energy Credits
  - Value: at least 10
- **None of the following:**
  - **Has Monthly Income:**
    - Resource: Energy Credits
    - Value: at least 40
- **The source -> Target:**
  - **None of these:**
    - Has **Fanatic Xenophobe** ethic
    - Has **Fanatic Authoritarian** ethic

### Effects

- Gain Energy Credits -600

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **Less likely (x0.4)** if
  - **Has Monthly Income:**
    - Resource: Energy Credits
    - Value: fewer than 40

## Option 5 of 6: Perhaps bribery would be more effective?

Button text key: `operation.5005.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 400

### Shows if

The option is only shown if:

- **Has Monthly Income:**
  - Resource: Energy Credits
  - Value: fewer than 10
- **The source -> Target:**
  - **None of these:**
    - Has **Fanatic Xenophobe** ethic
    - Has **Fanatic Authoritarian** ethic

### Effects

- Gain Energy Credits -400

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **Less likely (x0.5)** if
  - **Has Monthly Income:**
    - Resource: Energy Credits
    - Value: fewer than 25

## Option 6 of 6: Have our Asset handle this problem.

Button text key: `operation.5005.d`

**Tooltip:** *Expending our Spy Network Asset will allow progress to resume.* (key `tooltip_espionage_asset_guaranteed_resume`)

### Shows if

The option is only shown if:

- **The source:**
  - Has Espionage Asset Subterfuge: OR Has Espionage Asset Diplomacy:

### Effects

- **The source:**
  - **If the following is true:**
    - Has Espionage Asset Subterfuge: **yes**
  - **Then do:**
    - Destroy Espionage Asset Subterfuge: **yes**
  - **Otherwise, if:**
    - Has Espionage Asset Diplomacy: **yes**
  - **Then do:**
    - Destroy Espionage Asset Diplomacy: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Espionage Operation Progress Locked: **no**

## Flags set by this event

`recent_op_operative_spooked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
