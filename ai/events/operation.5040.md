# Drain on Resources

- **Type:** Event
- **ID:** `operation.5040`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5040](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Drain on Resources (text key `operation.5040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target.capital_scope`
- **Picture:** `GFX_evt_gunrunning` ([image](https://www.stnewhorizons.org/pictures/gunrunning.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Spymaster \[from.spynetwork.leader.GetName\] recently launched a quiet investigation into \[from.spynetwork.leader.GetHisHer\] own operatives in the \[from.target.GetName\], after noticing a recent drop in their performance.

\[from.spynetwork.leader.GetHeSheCap\] \[from.spynetwork.leader.GetHasHave\] discovered these operatives skimming from resources allocated to intelligence-gathering and bribes. These goods and currencies are being re-invested elsewhere in \[from.target.GetAdj\] business concerns, earning the operatives a comfortable profit at our expense. As a result, their attention and loyalties have clearly become divided.

Progress on Operation \[from.GetName\] has been put on hold for the moment, until $role_spymaster$ \[from.spynetwork.leader.GetName\] can re-assert operational efficiency.

## Trigger Conditions

The event can only fire if:

- The source exists
- Is a regular empire
- **The source -> Target:**
  - Is a regular empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
- Set country flag *"recent_op_drain_resources"* (600 days)

## Options (3)

1. This cannot be tolerated. Issue reprimands.
2. Dispose of these operatives.
3. This could give us an interesting edge.

## Option 1 of 3: This cannot be tolerated. Issue reprimands.

Button text key: `operation.5040.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **8:**
      - Trigger event [operation.5041](https://www.stnewhorizons.org/ai/events/operation.5041.md) after 2 days
    - **2:**
      - **Modifier:**
        - `factor = 2`
        - **The source -> Target:**
          - Is a Megacorp
      - **Modifier:**
        - `factor = 4`
        - **The source -> Target:**
          - Is Xenophobe
      - Trigger event [operation.5042](https://www.stnewhorizons.org/ai/events/operation.5042.md) after 2 days

### Triggers events

- [Operatives Toe the Line](https://www.stnewhorizons.org/ai/events/operation.5041.md) (`operation.5041`)
- [Operatives Cut Ties](https://www.stnewhorizons.org/ai/events/operation.5042.md) (`operation.5042`)

## Option 2 of 3: Dispose of these operatives.

Button text key: `operation.5040.b`

### Shows if

The option is only shown if:

- **The source -> Spynetwork:**
  - Has Available Spy Power: at least 10
- **None of these:**
  - Is Pacifist
  - Has **Fanatic Xenophile** ethic

### Effects

- **The source:**
  - Set Espionage Operation Progress Locked: **no**
  - **Spynetwork:**
    - -10 Add Spy Network Level

## Option 3 of 3: This could give us an interesting edge.

Button text key: `operation.5040.c`

### Requires

The option can only be picked if:

- **Not:** Has active modifier **Enterprising Spy Network**
- **Any one of:**
  - Has Commercial Pact: From.Target
  - **The source -> Target:**
    - **For any owned planet where:**
      - Corporate Branch Office: Root

### Effects

- **The root scope:**
  - Apply modifier **"Enterprising Spy Network"** for 720 days
  - **The source:**
    - Set Espionage Operation Progress Locked: **no**

## Triggers (2)

Events this event fires:

- [Operatives Toe the Line](https://www.stnewhorizons.org/ai/events/operation.5041.md) (`operation.5041`) - from option 1
- [Operatives Cut Ties](https://www.stnewhorizons.org/ai/events/operation.5042.md) (`operation.5042`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Drain on Resources](https://www.stnewhorizons.org/ai/events/operation.5040.md) (`operation.5040`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Drain on Resources](https://www.stnewhorizons.org/ai/events/operation.5040.md) (`operation.5040`) <- **this event**
- depth 1: [Operatives Toe the Line](https://www.stnewhorizons.org/ai/events/operation.5041.md) (`operation.5041`)
- depth 1: [Operatives Cut Ties](https://www.stnewhorizons.org/ai/events/operation.5042.md) (`operation.5042`)

## Flags set by this event

`recent_op_drain_resources`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
