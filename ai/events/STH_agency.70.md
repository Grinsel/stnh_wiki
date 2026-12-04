# Interspecies Medical Exchange

- **Type:** Event
- **ID:** `STH_agency.70`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.70](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** Interspecies Medical Exchange (text key `STH_agency.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_agency_events.txt`

## Description

We are always grateful for any temporary loans of personnel to the Interspecies Medical Exchange. Did you have someone in mind?

## Trigger Conditions

The event can only fire if:

- Target "interspecies medical exchange" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"talkingToIME"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Medical Leader: **yes**
    - Leader Class: Scientist
  - Remember this as target *"loanLeader1"*
- **If the following is true:**
  - Target "loanLeader1" exists
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Medical Leader: **yes**
      - Leader Class: Scientist
      - **None of these:**
        - Is the same as Target "loanLeader1"
    - Remember this as target *"loanLeader2"*

## Options (3)

1. Transfer Doctor \[loanLeader1.GetName\].
2. Transfer Doctor \[loanLeader2.GetName\].
3. Back.

## Option 1 of 3: Transfer Doctor \[loanLeader1.GetName\].

Button text key: `STH_agency.70.a`

**Tooltip:** *Doctor \[loanLeader1.GetName\] is seconded to the Interspecies Medical Exchange.* (key `STH_agency.70.a.tooltip`)

### Shows if

The option is only shown if:

- Target "loanLeader1" exists

### Effects

- **Response text:** I shall make the arrangements to accommodate Doctor \[loanLeader1.GetName\] immediately.
- **Target "loanLeader1":**
  - Add Scaling Leader Influence: **yes**
  - Set Secondment Flags: **yes**
- ***Behind the scenes:***
  - **Target "loanLeader1":**
    - Set leader flag *"IME_Loaned_From:@Root"*
    - Set leader flag *"IME_exchange"*
    - Exile leader as: loanCandidate
  - **Target "interspecies medical exchange":**
    - **The leader:**
      - Remember this as target *"originalLeader"*
      - Unassign leader
    - Set Leader: LoanCandidate
    - **The leader:**
      - Unassign leader
    - Assign leader: Target "originalLeader"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- **More likely (x10)** if Target "loanLeader1" exists

### Flags set

`IME_exchange`, `IME_Loaned_From:@Root`

## Option 2 of 3: Transfer Doctor \[loanLeader2.GetName\].

Button text key: `STH_agency.70.b`

**Tooltip:** *Doctor \[loanLeader2.GetName\] is seconded to the Interspecies Medical Exchange.* (key `STH_agency.70.b.tooltip`)

### Shows if

The option is only shown if:

- Target "loanLeader2" exists

### Effects

- **Response text:** I shall make the arrangements to accommodate Doctor \[loanLeader2.GetName\] immediately.
- **Target "loanLeader2":**
  - Add Scaling Leader Influence: **yes**
  - Set Secondment Flags: **yes**
- ***Behind the scenes:***
  - **Target "loanLeader2":**
    - Set leader flag *"IME_Loaned_From:@Root"*
    - Set leader flag *"IME_exchange"*
    - Exile leader as: loanCandidate
  - **Target "interspecies medical exchange":**
    - **The leader:**
      - Remember this as target *"originalLeader"*
      - Unassign leader
    - Set Leader: LoanCandidate
    - **The leader:**
      - Unassign leader
    - Assign leader: Target "originalLeader"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Flags set

`IME_exchange`, `IME_Loaned_From:@Root`

## Option 3 of 3: Back.

Button text key: `STH_agency.70.z`

### Effects

- ***Behind the scenes:***
  - Remove country flag *"talkingToIME"*
  - Trigger event [STH_agency.50](https://www.stnewhorizons.org/ai/events/STH_agency.50.md)

### Triggers events

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`)

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"talkingToIME"*

## Triggered By (1)

Events that fire this event:

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`) - via option 5 "Loan a doctor to the I.M.E."

## Triggers (1)

Events this event fires:

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`)
- depth 10: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.70.md) (`STH_agency.70`) <- **this event**

## Flags set by this event

`IME_exchange`, `IME_Loaned_From:@Root`, `talkingToIME`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
