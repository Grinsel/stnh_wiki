# Klingon War and Science Facility

- **Type:** Event
- **ID:** `STH_science.1010`
- **Listed in:** [Events > STH_science](https://www.stnewhorizons.org/ai/events/groups/sth-science.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.1010](https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_science` (faction: generic, category: misc, 29 events)
- **Title:** Klingon War and Science Facility (text key `STH_science.1010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_naval_science_events.txt`

## Description

Qa'pla \[Root.GetRulerTitle\] \[Root.GetRulerName\] welcome to our science facility. This is where we coordinate our scientific efforts which aid the Klingon war machine against its enemies.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_science_diplomacy_engaged"*
- ***Behind the scenes:***
  - **Create a new leader:**
    - Class: Scientist
    - Name:
    - +1 Skill
    - Species: Owner Species
    - **Effect:**
  - **The newly created leader:**
    - Remember this as target *"science_leader"*
    - Set leader flag *"science_leader"*

## Options (5)

1. What is the role of the ASDB?
2. How does this work?
3. Set Research Focus.
4. Research rare or special technologies.
5. End Session.

## Option 1 of 5: What is the role of the ASDB?

Button text key: `STH_shipyards.10.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** This facility brings together the greatest minds across \[Root.GetName\] you can set a research focus or even research rare technologies.
- Custom Gui: Enclave Curator Option

## Option 2 of 5: How does this work?

Button text key: `STH_science.10.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Rare technologies or scientists appear at the appropriate time and can be researched or added to the research options. Scientists can also appear to be recruited for a short period of time.
- Custom Gui: Enclave Curator Option

## Option 3 of 5: Set Research Focus.

Button text key: `STH_science.10.c`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"naval_science_researching"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_science.20](https://www.stnewhorizons.org/ai/events/STH_science.20.md)

### Triggers events

- [Research Focus Department](https://www.stnewhorizons.org/ai/events/STH_science.20.md) (`STH_science.20`)

## Option 4 of 5: Research rare or special technologies.

Button text key: `STH_science.10.d`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"naval_science_researching"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_science.1030](https://www.stnewhorizons.org/ai/events/STH_science.1030.md)

### Triggers events

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.1030.md) (`STH_science.1030`)

## Option 5 of 5: End Session.

Button text key: `STH_science.10.zz`

### Effects

- Remove country flag *"naval_science_diplomacy_engaged"*

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_science_diplomacy_engaged"*

## Triggered By (5)

Events that fire this event:

- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 12 "Klingon Science Institute Menu.", option 13 "Romulan Science Institute Menu."
- [`STH_science.1`](https://www.stnewhorizons.org/ai/events/STH_science.1.md) - via its own effects (not a specific option)
- [`STH_science.1000`](https://www.stnewhorizons.org/ai/events/STH_science.1000.md) - via its own effects (not a specific option)
- [Research Focus](https://www.stnewhorizons.org/ai/events/STH_science.1020.md) (`STH_science.1020`) - via option 4 "Back."
- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.1030.md) (`STH_science.1030`) - via option 4 "Back."

## Triggers (2)

Events this event fires:

- [Research Focus Department](https://www.stnewhorizons.org/ai/events/STH_science.20.md) (`STH_science.20`) - from option 3
- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.1030.md) (`STH_science.1030`) - from option 4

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
- depth 9: [Klingon War and Science Facility](https://www.stnewhorizons.org/ai/events/STH_science.1010.md) (`STH_science.1010`) <- **this event**

## Flags set by this event

`naval_science_diplomacy_engaged`, `science_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
