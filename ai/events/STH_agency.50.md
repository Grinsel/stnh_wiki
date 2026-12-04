# Interspecies Medical Exchange

- **Type:** Event
- **ID:** `STH_agency.50`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.50](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** Interspecies Medical Exchange (text key `STH_agency.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_agency_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings, \[Root.Leader.GetTitle\] \[Root.Leader.GetName\], I am Administrator \[interspecies_medical_exchange.Leader.GetName\] of the Interspecies Medical Exchange.

How can we be of assistance today?

**Condition** (this text is used if):

- Country flag *"IME_member"* is set

## Description variant 2 of 2

Greetings, \[Root.Leader.GetTitle\] \[Root.Leader.GetName\], I am Administrator \[interspecies_medical_exchange.Leader.GetName\] of the Interspecies Medical Exchange.

While the medical needs of most species are unique, there is logic in pooling resources to aid research. The Interspecies Medical Exchange promotes medical research and cross-species collaboration. There are costs associated with joining the organisation, however the benefits are likely to far outweigh them.

**Condition** (this text is used if):

- **Not:** Country flag *"IME_member"* is set

## Trigger Conditions

The event can only fire if:

- Target "interspecies medical exchange" exists
- **FROM:**
  - Is the same as Target "interspecies medical exchange"
- **Not:** Country flag *"talkingToIME"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"IMEleader"*
- Set country flag *"talkingToIME"*

## Options (6)

1. What is the Interspecies Medical Exchange?
2. Join the Interspecies Medical Exchange.
3. Leave the Interspecies Medical Exchange.
4. Request an I.M.E. doctor.
5. Loan a doctor to the I.M.E.
6. Exit.

## Option 1 of 6: What is the Interspecies Medical Exchange?

Button text key: `STH_agency.50.q`

### Effects

- **Response text:** The Interspecies Medical Exchange is an interstellar programme that allows doctors from various species to volunteer to serve on alien worlds in order to further their understanding of xenobiology. The I.M.E. is committed to the sharing of medical knowledge, and we hope to foster cooperation between all governments that join us.
- *Dialog only - no gameplay effects*

## Option 2 of 6: Join the Interspecies Medical Exchange.

Button text key: `STH_agency.50.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"IME_member"* is set
- Has Energy Credits: Amount: at least 100

### Effects

- **Response text:** Very good. Cooperation is in our people's interests.
- Apply modifier **"Interspecies Medical Exchange"** for -1 days
- Small Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Set country flag *"IME_member"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Flags set

`IME_member`

## Option 3 of 6: Leave the Interspecies Medical Exchange.

Button text key: `STH_agency.50.b`

### Shows if

The option is only shown if:

- Country flag *"IME_member"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_agency.80](https://www.stnewhorizons.org/ai/events/STH_agency.80.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.80.md) (`STH_agency.80`)

## Option 4 of 6: Request an I.M.E. doctor.

Button text key: `STH_agency.50.c`

### Shows if

The option is only shown if:

- Country flag *"IME_member"* is set
- **Target "interspecies medical exchange":**
  - **For any owned leader where:**
    - Leader flag *"IME_exchange"* is set
    - **Not:** Leader flag *"IME_Loaned_From:@Root"* is set
- Has Influence: Amount: at least 100

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_agency.60](https://www.stnewhorizons.org/ai/events/STH_agency.60.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- **More likely (x5)** if
  - **Target "interspecies medical exchange":**
    - **For any owned leader where:**
      - Leader flag *"IME_exchange"* is set

### Triggers events

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.60.md) (`STH_agency.60`)

## Option 5 of 6: Loan a doctor to the I.M.E.

Button text key: `STH_agency.50.d`

### Shows if

The option is only shown if:

- Country flag *"IME_member"* is set
- **For any owned leader where:**
  - Is Medical Leader: **yes**
  - Leader Class: Scientist

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_agency.70](https://www.stnewhorizons.org/ai/events/STH_agency.70.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- **More likely (x5)** if
  - **For any owned leader where:**
    - Is Medical Leader: **yes**
    - Leader Class: Scientist

### Triggers events

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.70.md) (`STH_agency.70`)

## Option 6 of 6: Exit.

Button text key: `STH_agency.50.z`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"talkingToIME"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

## Triggered By (6)

Events that fire this event:

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.5.md) (`STH_agency.5`) - via option 1 "Join the Interspecies Medical Exchange."
- [`STH_agency.10`](https://www.stnewhorizons.org/ai/events/STH_agency.10.md) - via its own effects (not a specific option)
- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.60.md) (`STH_agency.60`) - via option 3 "Back."
- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.70.md) (`STH_agency.70`) - via option 3 "Back."
- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.80.md) (`STH_agency.80`) - via option 2 "Back."
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 17 "Interspecies Medical Exchange Menu."

## Triggers (3)

Events this event fires:

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.60.md) (`STH_agency.60`) - from option 4
- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.70.md) (`STH_agency.70`) - from option 5
- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.80.md) (`STH_agency.80`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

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
- depth 9: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`) <- **this event**

## Flags set by this event

`IME_member`, `talkingToIME`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
