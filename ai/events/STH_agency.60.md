# Interspecies Medical Exchange

- **Type:** Event
- **ID:** `STH_agency.60`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.60](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** Interspecies Medical Exchange (text key `STH_agency.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_agency_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

There are a number of doctors currently available for secondment at the I.M.E., Doctors \[hireLeader1.GetName\] and \[hireLeader2.GetName\] for instance. Would you like to request either for a transfer?

**Condition** (this text is used if):

- Target "hireLeader1" exists
- Target "hireLeader2" exists

## Description variant 2 of 3

The good Doctor \[hireLeader1.GetName\] is currently available for secondment here at the I.M.E. Would you like to request \[hireLeader1.GetHerHis\] transfer?

**Condition** (this text is used if):

- Target "hireLeader1" exists
- **Not:** Target "hireLeader2" exists

## Description variant 3 of 3

Unfortunately we currently have no personnel available for transfer.

**Condition** (this text is used if):

- **None of these:**
  - Target "hireLeader1" exists
  - Target "hireLeader2" exists

## Trigger Conditions

The event can only fire if:

- Target "interspecies medical exchange" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"talkingToIME"*
- **Target "interspecies medical exchange":**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Medical Leader: **yes**
      - **Not:** Leader flag *"IME_Loaned_From:@Root"* is set
    - Remember this as target *"hireLeader1"*
  - **If the following is true:**
    - Target "hireLeader1" exists
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Is Medical Leader: **yes**
        - **Not:** Leader flag *"IME_Loaned_From:@Root"* is set
        - **None of these:**
          - Is the same as Target "hireLeader1"
      - Remember this as target *"hireLeader2"*

## Options (3)

1. Transfer Doctor \[hireLeader1.GetName\].
2. Transfer Doctor \[hireLeader2.GetName\].
3. Back.

## Option 1 of 3: Transfer Doctor \[hireLeader1.GetName\].

Button text key: `STH_agency.60.a`

**Tooltip:** *Doctor \[hireLeader1.GetName\] is seconded to the \[Root.GetName\].* (key `STH_agency.60.a.tooltip`)

### Shows if

The option is only shown if:

- Target "hireLeader1" exists
- Has Influence: Amount: at least 100

### Effects

- **Response text:** I shall inform Doctor \[hireLeader1.GetName\] immediately.
- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Clone a leader:**
    - Class: Scientist
    - **Target:** event_target:hireLeader1
    - **Effect:**
      - **Target "hireLeader1":**
        - **Kill leader:**
          - Show Notification: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- **More likely (x10)** if Target "hireLeader1" exists

## Option 2 of 3: Transfer Doctor \[hireLeader2.GetName\].

Button text key: `STH_agency.60.b`

**Tooltip:** *Doctor \[hireLeader2.GetName\] is seconded to the \[Root.GetName\].* (key `STH_agency.60.b.tooltip`)

### Shows if

The option is only shown if:

- Target "hireLeader2" exists
- Has Influence: Amount: at least 100

### Effects

- **Response text:** I shall inform Doctor \[hireLeader2.GetName\] immediately.
- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Clone a leader:**
    - Class: Scientist
    - **Target:** event_target:hireLeader2
    - **Effect:**
      - **Target "hireLeader2":**
        - **Kill leader:**
          - Show Notification: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 3 of 3: Back.

Button text key: `STH_agency.60.z`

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

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`) - via option 4 "Request an I.M.E. doctor."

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
- depth 10: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.60.md) (`STH_agency.60`) <- **this event**

## Flags set by this event

`talkingToIME`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
