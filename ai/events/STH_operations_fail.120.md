# Suspicious Activity Detected

- **Type:** Event
- **ID:** `STH_operations_fail.120`
- **Listed in:** [Events > STH_operations_fail](https://www.stnewhorizons.org/ai/events/groups/sth-operations-fail.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operations_fail&selectedEvent=STH_operations_fail.120](https://www.stnewhorizons.org/events.html?namespace=STH_operations_fail&selectedEvent=STH_operations_fail.120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operations_fail` (faction: generic, category: misc, 7 events)
- **Title:** Suspicious Activity Detected (text key `STH_operations_fail.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_fail_events.txt`

## Description

Our Internal Security forces have detected some suspicious activity on one of our planets. Our Spymaster believes that the \[from.target.GetAdj\] agents have become aware of our counter-intelligence investigation and are attempting to secure their security network.

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
- Set country flag *"recent_op_counter_spy_alert"* (600 days)

## Options (5)

1. Investigate immediately.
2. Take no further action.
3. Tap their network.
4. Tap their network.
5. Tap their network.

## Option 1 of 5: Investigate immediately.

Button text key: `STH_operations_fail.120.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **1:**
      - Trigger event [STH_operations_fail.122](https://www.stnewhorizons.org/ai/events/STH_operations_fail.122.md) after 15 days (random delay up to 90 days)
    - **5:**
      - **Modifier:**
        - `factor = 0.5`
        - **Relative Encryption Decryption:**
          - **Target:** from.target
          - Value: fewer than 0.6
      - **Modifier:**
        - `factor = 0.5`
        - **Relative Encryption Decryption:**
          - **Target:** from.target
          - Value: fewer than 0.8
      - **Modifier:**
        - `factor = 1.5`
        - **Relative Encryption Decryption:**
          - **Target:** from.target
          - Value: more than 1.3
      - **Modifier:**
        - `factor = 1.5`
        - **Relative Encryption Decryption:**
          - **Target:** from.target
          - Value: more than 1.6

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [Internal Security Operations Completed](https://www.stnewhorizons.org/ai/events/STH_operations_fail.122.md) (`STH_operations_fail.122`)

## Option 2 of 5: Take no further action.

Button text key: `STH_operations_fail.120.b`

### Effects

- **The source:**
  - Apply modifier **"Security Alert"** for 280 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

## Option 3 of 5: Tap their network.

Button text key: `STH_operations_fail.120.c`

**Tooltip:** *Expending our Spy Network Asset will allow progress to resume.* (key `tooltip_espionage_asset_guaranteed_resume`)

### Shows if

The option is only shown if:

- **The source -> Target:**
  - Is a normal country
- **Any one of:**
  - **The source:**
    - Has Espionage Asset: Hacker
  - **The source -> Spynetwork:**
    - Has Espionage Asset: Hacker

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - An Asset within this Spy Network enables us to take this course of action.
- **If the following is true:**
  - **The source:**
    - Has Espionage Asset: Hacker
- **Then do:**
  - **The source:**
    - Destroy Espionage Asset: Hacker
- **Otherwise, if:**
  - **The source -> Spynetwork:**
    - Has Espionage Asset: Hacker
- **Then do:**
  - **The source -> Spynetwork:**
    - Destroy Espionage Asset: Hacker

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 15`

## Option 4 of 5: Tap their network.

Button text key: `STH_operations_fail.120.c`

**Tooltip:** *Expending our Spy Network Asset will allow progress to resume.* (key `tooltip_espionage_asset_guaranteed_resume`)

### Shows if

The option is only shown if:

- **The source -> Target:**
  - Is a Hive Mind
- **Any one of:**
  - **The source:**
    - Has Espionage Asset: Ephapse Relay
  - **The source -> Spynetwork:**
    - Has Espionage Asset: Ephapse Relay

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - An Asset within this Spy Network enables us to take this course of action.
- **If the following is true:**
  - **The source:**
    - Has Espionage Asset: Ephapse Relay
- **Then do:**
  - **The source:**
    - Destroy Espionage Asset: Ephapse Relay
- **Otherwise, if:**
  - **The source -> Spynetwork:**
    - Has Espionage Asset: Ephapse Relay
- **Then do:**
  - **The source -> Spynetwork:**
    - Destroy Espionage Asset: Ephapse Relay

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 15`

## Option 5 of 5: Tap their network.

Button text key: `STH_operations_fail.120.c`

**Tooltip:** *Expending our Spy Network Asset will allow progress to resume.* (key `tooltip_espionage_asset_guaranteed_resume`)

### Shows if

The option is only shown if:

- **The source -> Target:**
  - Is a Machine Empire
- **Any one of:**
  - **The source:**
    - Has Espionage Asset: Engagement Protocol
  - **The source -> Spynetwork:**
    - Has Espionage Asset: Engagement Protocol

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - An Asset within this Spy Network enables us to take this course of action.
- **If the following is true:**
  - **The source:**
    - Has Espionage Asset: Engagement Protocol
- **Then do:**
  - **The source:**
    - Destroy Espionage Asset: Engagement Protocol
- **Otherwise, if:**
  - **The source -> Spynetwork:**
    - Has Espionage Asset: Engagement Protocol
- **Then do:**
  - **The source -> Spynetwork:**
    - Destroy Espionage Asset: Engagement Protocol

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 15`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Espionage Operation Progress Locked: **no**

## Triggers (1)

Events this event fires:

- [Internal Security Operations Completed](https://www.stnewhorizons.org/ai/events/STH_operations_fail.122.md) (`STH_operations_fail.122`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Suspicious Activity Detected](https://www.stnewhorizons.org/ai/events/STH_operations_fail.120.md) (`STH_operations_fail.120`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Suspicious Activity Detected](https://www.stnewhorizons.org/ai/events/STH_operations_fail.120.md) (`STH_operations_fail.120`) <- **this event**
- depth 1: [Internal Security Operations Completed](https://www.stnewhorizons.org/ai/events/STH_operations_fail.122.md) (`STH_operations_fail.122`)

## Flags set by this event

`recent_op_counter_spy_alert`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
