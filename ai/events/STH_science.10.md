# Starfleet Science and Engineering

- **Type:** Event
- **ID:** `STH_science.10`
- **Listed in:** [Events > STH_science](https://www.stnewhorizons.org/ai/events/groups/sth-science.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.10](https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_science` (faction: generic, category: misc, 29 events)
- **Title:** Starfleet Science and Engineering (text key `STH_science.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `jstation_room` ([image](https://www.stnewhorizons.org/pictures/jstation_room.webp))
- **Source file:** `STH_naval_science_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Welcome \[Root.GetRulerTitle\] \[Root.GetRulerName\] to the Imperial Science Division here on at our primary R&D facility within the Empire.

This division focusing on bringing the greatest minds within Starfleet together to research cutting edge technologies and focusing our efforts to control the galaxy.

Long live the Empire!

**Condition** (this text is used if):

- Country flag *"terran_empire"* is set

## Description variant 2 of 4

We are currently focusing on an ongoing research project, it should be completedly shortly and then we can assist you further.

**Condition** (this text is used if):

- Country flag *"naval_science_researching"* is set

## Description variant 3 of 4

Welcome \[Root.GetRulerTitle\] \[Root.GetRulerName\] to the Starfleet Science Division here on at our primary R&D facility within the Federation.

This division focusing on bringing the greatest minds within Starfleet together to research cutting edge technologies and focusing our research efforts.

Please let me know if I can help you further \[Root.GetRulerTitle\].

**Condition** (this text is used if):

- Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set

## Description variant 4 of 4

Welcome \[Root.GetRulerTitle\] \[Root.GetRulerName\] to the Confederation Corp Science Division serving as Earth's primary research installation.

This division focuses on bringing the greatest minds within Confederation Corps together to research cutting-edge technologies and focusing our research efforts.

How can we service the people of Earth today?

**Condition** (this text is used if):

- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **Create a new leader:**
    - Class: Scientist
    - Name:
    - +1 Skill
    - Species: Owner Species
    - **Effect:**
      - Recruitable: **no**
      - Remember this as target *"science_leader"*
      - Set leader flag *"science_leader"*
- Set country flag *"naval_science_diplomacy_engaged"*

## Options (7)

1. What is the role of the ASDB?
2. How does this work?
3. Set Research Focus.
4. Research rare or special technologies.
5. Visit Science Council to adjust research focus.
6. Recruit Scientists from the Science Division.
7. End Session.

## Option 1 of 7: What is the role of the ASDB?

Button text key: `STH_shipyards.10.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** This facility brings together the greatest minds across \[Root.GetName\] you can set a research focus or even research rare technologies.
- Custom Gui: Enclave Curator Option

## Option 2 of 7: How does this work?

Button text key: `STH_science.10.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Rare technologies or scientists appear at the appropriate time and can be researched or added to the research options. Scientists can also appear to be recruited for a short period of time.
- Custom Gui: Enclave Curator Option

## Option 3 of 7: Set Research Focus.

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

## Option 4 of 7: Research rare or special technologies.

Button text key: `STH_science.10.d`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"naval_science_researching"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_science.300](https://www.stnewhorizons.org/ai/events/STH_science.300.md)

### Triggers events

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.300.md) (`STH_science.300`)

## Option 5 of 7: Visit Science Council to adjust research focus.

Button text key: `theFederation.90.e`

### Requires

The option can only be picked if:

- **Not:** Country flag *"member_world_research_cooldown"* is set

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [theFederation.99](https://www.stnewhorizons.org/ai/events/theFederation.99.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.99.md) (`theFederation.99`)

## Option 6 of 7: Recruit Scientists from the Science Division.

Button text key: `STH_science.10.e`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **None of these:**
    - Country flag *"naval_science_researching"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_science.200](https://www.stnewhorizons.org/ai/events/STH_science.200.md)

### Triggers events

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.200.md) (`STH_science.200`)

## Option 7 of 7: End Session.

Button text key: `STH_science.10.zz`

### Effects

- Remove country flag *"naval_science_diplomacy_engaged"*

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_science_diplomacy_engaged"*

## Triggered By (6)

Events that fire this event:

- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 11 "Science Institute Menu."
- [`STH_science.1`](https://www.stnewhorizons.org/ai/events/STH_science.1.md) - via its own effects (not a specific option)
- [Research Focus Department](https://www.stnewhorizons.org/ai/events/STH_science.20.md) (`STH_science.20`) - via option 4 "Back."
- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.200.md) (`STH_science.200`) - via option 9 "Back."
- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.300.md) (`STH_science.300`) - via option 30 "Back."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.99.md) (`theFederation.99`) - via option 2 "Back."

## Triggers (4)

Events this event fires:

- [Research Focus Department](https://www.stnewhorizons.org/ai/events/STH_science.20.md) (`STH_science.20`) - from option 3
- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.200.md) (`STH_science.200`) - from option 6
- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.300.md) (`STH_science.300`) - from option 4
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.99.md) (`theFederation.99`) - from option 5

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
- depth 9: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`) <- **this event**

## Flags set by this event

`naval_science_diplomacy_engaged`, `science_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
