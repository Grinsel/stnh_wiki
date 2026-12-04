# Grisly Countermeasures

- **Type:** Event
- **ID:** `operation.5050`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5050](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Grisly Countermeasures (text key `operation.5050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target`
- **Picture:** `GFX_evt_laser_grid` ([image](https://www.stnewhorizons.org/pictures/laser_grid.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

An operative in the \[from.target.owner.GetName\] has fallen foul of an anti-tampering device, installed in the service ducts of the \[from.target.GetName\] starbase.

Their injuries are severe, but our operative managed to complete their task and has maintained cover so far. It is clear to the \[from.target.owner.GetAdj\] authorities, however, that the incident was unusual, bordering on suspicious. Questions are being asked, and the longer our operative remains in their medical care, the greater the risk our cover will be blown.

**Condition** (this text is used if):

- Is not a Machine Empire
- **The source -> Spynetwork -> Target:**
  - Has Hostile Espionage Operation Ethics: **no**

## Description variant 2 of 3

An operative in the \[from.target.owner.GetName\] has fallen foul of an anti-tampering device, installed in the service ducts of the \[from.target.GetName\] starbase.

The drone has sustained serious damage, but has completed its task and has maintained cover so far. It is clear to the \[from.target.owner.GetAdj\] authorities, however, that the incident was unusual, bordering on suspicious. Questions are being asked, and the longer our operative remains under their supervision, the greater the risk of exposure.

**Condition** (this text is used if):

- Is a Machine Empire
- **The source -> Spynetwork -> Target:**
  - Has Hostile Espionage Operation Ethics: **no**

## Description variant 3 of 3

An operative in the \[from.target.owner.GetName\] has fallen foul of an anti-tampering device, installed in the service ducts of the \[from.target.GetName\] starbase.

They are currently unable to move far or else lend more than basic support to the rest of the operation, so they have secured a reasonably safe hideout. There is, however, bound to be a maintenance sweep of the area before long. The longer our operative remains in \[from.target.owner.GetAdj\] care, the greater the risk of exposure.

**Condition** (this text is used if):

- **The source -> Spynetwork -> Target:**
  - Has Hostile Espionage Operation Ethics: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_op_grisly_countermeasures"* (1000 days)
- **The source:**
  - Set Espionage Operation Progress Locked: **yes**

## Options (3)

1. Arrange for an extraction.
2. We must proceed without them.
3. Disavow.

## Option 1 of 3: Arrange for an extraction.

Button text key: `operation.5050.a`

### Shows if

The option is only shown if:

- **The source:**
  - Has Espionage Asset Sabotage: **yes**
  - **Spynetwork:**
    - Has Available Spy Power: more than 10

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- **The source:**
  - Destroy Espionage Asset Sabotage: **yes**
  - Set Espionage Operation Progress Locked: **no**
- **The source -> Spynetwork:**
  - -10 Add Spy Network Level

## Option 2 of 3: We must proceed without them.

Button text key: `operation.5050.b`

### Effects

- **The source:**
  - Apply modifier **"Operative Injured"**
  - Set Espionage Operation Progress Locked: **no**
- **The source -> Spynetwork:**
  - Apply modifier **"Grisly Countermeasures"** for 360 days

## Option 3 of 3: Disavow.

Button text key: `DISAVOW`

**Tooltip:** *Cancels Operation \[from.GetName\]. There is a high chance our actions will go unnoticed, depending on the target's Encryption. Success is guaranteed if we have a Sabotage Asset assigned to this Operation.* (key `operation.5050.c.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The root scope:**
    - Set country flag *"burn_notice_achievement"*
    - Set country flag *"has_disavowed_operative"* (36000 days)
  - **Locked Random List:**
    - **5:**
      - **Modifier:**
        - `factor = 0.2`
        - **The source -> Target -> The owner:**
          - **Relative Encryption Decryption:**
            - **Target:** root
            - Value: more than 1.4
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - **The source:**
          - Has Espionage Asset Sabotage: **yes**
      - **The source -> Target -> The owner:**
        - Trigger event [espionage.1070](https://www.stnewhorizons.org/ai/events/espionage.1070.md)
- **The source:**
  - **If the following is true:**
    - Has Espionage Asset Sabotage: **yes**
  - **Then do:**
    - Destroy Espionage Asset Sabotage: **yes**
  - ***Behind the scenes:***
    - Set Espionage Operation Progress Locked: **no**
    - Destroy Espionage Operation: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x8)** if
  - **The root scope:**
    - **Relative Encryption Decryption:**
      - **Target:** from.target.owner
      - Value: fewer than 1

### Triggers events

- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)

### Flags set

`burn_notice_achievement`, `has_disavowed_operative`

## Triggers (1)

Events this event fires:

- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`) - from option 3

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- depth 2: [Grisly Countermeasures](https://www.stnewhorizons.org/ai/events/operation.5050.md) (`operation.5050`) <- **this event**

## Flags set by this event

`burn_notice_achievement`, `has_disavowed_operative`, `recent_op_grisly_countermeasures`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
