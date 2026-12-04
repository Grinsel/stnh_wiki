# Contact lost with infiltration team

- **Type:** Event
- **ID:** `STH_operations_fail.100`
- **Listed in:** [Events > STH_operations_fail](https://www.stnewhorizons.org/ai/events/groups/sth-operations-fail.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operations_fail&selectedEvent=STH_operations_fail.100](https://www.stnewhorizons.org/events.html?namespace=STH_operations_fail&selectedEvent=STH_operations_fail.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operations_fail` (faction: generic, category: misc, 7 events)
- **Title:** Contact lost with infiltration team (text key `STH_operations_fail.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_changeling1` ([image](https://www.stnewhorizons.org/pictures/changeling1.webp))
- **Source file:** `STH_operation_fail_events.txt`

## Description

We have concerning news from our field operatives involved in the mission to replace a hostile leader. We have lost contact with the team and the Founder they were protecting. It is possible that counter-intelligence forces are behind the loss of contact.

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
- Set country flag *"espionage_shapeshifter_lost"* (500 days)

## Options (2)

1. We must recover the Founder.
2. Abandon the recovery.

## Option 1 of 2: We must recover the Founder.

Button text key: `STH_operations_fail.100.a`

**Tooltip:** *Attempt to recover the asset at the cost of energy. The bigger the difference in encryption levels between the powers the better the chance of success.* (key `STH_operations_fail.100.toolip`)

### Requires

The option can only be picked if:

- **The source -> Spynetwork:**
  - Has Available Spy Power: at least 10

### Effects

- **The source -> Spynetwork:**
  - -10 Add Spy Network Level
- Small Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **8:**
      - **Modifier:**
        - `factor = 3`
        - **The source -> Target:**
          - **Relative Encryption Decryption:**
            - **Target:** root
            - Value: fewer than 1
      - Trigger event [STH_operations_fail.110](https://www.stnewhorizons.org/ai/events/STH_operations_fail.110.md) after 30 days (random delay up to 10 days)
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
            - Value: more than 1.5
      - Trigger event [STH_operations_fail.111](https://www.stnewhorizons.org/ai/events/STH_operations_fail.111.md) after 30 days (random delay up to 10 days)
      - **The source -> Target:**
        - **If the following is true:**
          - **Any Spynetwork:**
            - **The owner:**
              - Is the same as The previous scope
            - **Target:**
              - Is the same as The root scope
        - **Then do:**
          - Set country flag *"espionage_caught_changeling"* (20 days)
          - Trigger event [STH_operations_fail.112](https://www.stnewhorizons.org/ai/events/STH_operations_fail.112.md) after 15 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x10)** if
  - **The source -> Spynetwork:**
    - Has Available Spy Power: more than 40

### Triggers events

- [Contact Reestablished](https://www.stnewhorizons.org/ai/events/STH_operations_fail.110.md) (`STH_operations_fail.110`)
- [Failed to recover our team](https://www.stnewhorizons.org/ai/events/STH_operations_fail.111.md) (`STH_operations_fail.111`)
- [Changeling infiltrator uncovered](https://www.stnewhorizons.org/ai/events/STH_operations_fail.112.md) (`STH_operations_fail.112`)

### Flags set

`espionage_caught_changeling`

## Option 2 of 2: Abandon the recovery.

Button text key: `STH_operations_fail.100.b`

### Effects

- Small Fixed Influence Cost: **yes**
- **The source -> Spynetwork:**
  - -10 Add Spy Network Level

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Destroy Espionage Operation: This

## Triggers (3)

Events this event fires:

- [Contact Reestablished](https://www.stnewhorizons.org/ai/events/STH_operations_fail.110.md) (`STH_operations_fail.110`) - from option 1
- [Failed to recover our team](https://www.stnewhorizons.org/ai/events/STH_operations_fail.111.md) (`STH_operations_fail.111`) - from option 1
- [Changeling infiltrator uncovered](https://www.stnewhorizons.org/ai/events/STH_operations_fail.112.md) (`STH_operations_fail.112`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Contact lost with infiltration team](https://www.stnewhorizons.org/ai/events/STH_operations_fail.100.md) (`STH_operations_fail.100`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Contact lost with infiltration team](https://www.stnewhorizons.org/ai/events/STH_operations_fail.100.md) (`STH_operations_fail.100`) <- **this event**
- depth 1: [Contact Reestablished](https://www.stnewhorizons.org/ai/events/STH_operations_fail.110.md) (`STH_operations_fail.110`)
- depth 1: [Failed to recover our team](https://www.stnewhorizons.org/ai/events/STH_operations_fail.111.md) (`STH_operations_fail.111`)
- depth 1: [Changeling infiltrator uncovered](https://www.stnewhorizons.org/ai/events/STH_operations_fail.112.md) (`STH_operations_fail.112`)

## Flags set by this event

`espionage_caught_changeling`, `espionage_shapeshifter_lost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
