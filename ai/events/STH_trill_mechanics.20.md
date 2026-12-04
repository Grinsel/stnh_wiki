# The Trill Joining

- **Type:** Event
- **ID:** `STH_trill_mechanics.20`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.20](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** The Trill Joining (text key `STH_trill_mechanics.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `trillsym_room` ([image](https://www.stnewhorizons.org/pictures/trillsym_room.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

This is a pinnacle moment in Trill initates life, a moment they would have been working towards their whole life. The joining of Trill and Host results in a unique individual a mixture of host, symbiont and the experiences of those who came before. The process is not without risk, and there is always the chance the process will not work. However this is the moment so many on Trill dream of. Available Symbionts are listed below.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"trill_republic"* is set

## Description variant 2 of 2

Welcome to the Trill joining process \[Root.GetName\] a process where any member of Trill society, whether serving the republic or as part of a wider service can return to Trill and attempt to compete the initiate process and host a Trill Symbiont. The journey starts when a Symbiont from the pools of Mak'ala is selected.

**Condition** (this text is used if):

- Is Overlord To: Event Target:Trill Republic

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned leader:**
  - **Where:**
    - Has trait **Trill Symbiont**
    - Leader flag *"symbiont_joined"* is set
  - **If the following is true:**
    - **None of the following:**
      - **For any country where:**
        - **For any owned leader where:**
          - Leader flag *"joinedWith@PrevPrev"* is set
  - **Then do:**
    - Remove leader flag *"symbiont_host_joined"*
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Trill Symbiont**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
      - Leader flag *"symbiont_pending_host"* is set
  - Remember this as target *"trill_symbiont_recruit_1"*
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Trill Symbiont**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
      - Leader flag *"symbiont_pending_host"* is set
    - **Not all of these:**
      - Target "trill symbiont recruit 1" exists
      - Is the same as Target "trill symbiont recruit 1"
  - Remember this as target *"trill_symbiont_recruit_2"*
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Trill Symbiont**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
      - Leader flag *"symbiont_pending_host"* is set
    - **Not all of these:**
      - Target "trill symbiont recruit 1" exists
      - Is the same as Target "trill symbiont recruit 1"
    - **Not all of these:**
      - Target "trill symbiont recruit 2" exists
      - Is the same as Target "trill symbiont recruit 2"
  - Remember this as target *"trill_symbiont_recruit_3"*
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Trill Symbiont**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
      - Leader flag *"symbiont_pending_host"* is set
    - **Not all of these:**
      - Target "trill symbiont recruit 1" exists
      - Is the same as Target "trill symbiont recruit 1"
    - **Not all of these:**
      - Target "trill symbiont recruit 2" exists
      - Is the same as Target "trill symbiont recruit 2"
    - **Not all of these:**
      - Target "trill symbiont recruit 3" exists
      - Is the same as Target "trill symbiont recruit 3"
  - Remember this as target *"trill_symbiont_recruit_4"*
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Trill Symbiont**
    - **None of these:**
      - Leader flag *"symbiont_host_joined"* is set
      - Leader flag *"symbiont_pending_host"* is set
    - **Not all of these:**
      - Target "trill symbiont recruit 1" exists
      - Is the same as Target "trill symbiont recruit 1"
    - **Not all of these:**
      - Target "trill symbiont recruit 2" exists
      - Is the same as Target "trill symbiont recruit 2"
    - **Not all of these:**
      - Target "trill symbiont recruit 3" exists
      - Is the same as Target "trill symbiont recruit 3"
    - **Not all of these:**
      - Target "trill symbiont recruit 4" exists
      - Is the same as Target "trill symbiont recruit 4"
  - Remember this as target *"trill_symbiont_recruit_5"*

## Options (7)

1. Select Symbiont \[trill_symbiont_recruit_1.GetName\].
2. Select Symbiont \[trill_symbiont_recruit_2.GetName\].
3. Select Symbion \[trill_symbiont_recruit_3.GetName\].
4. Select Symbiont \[trill_symbiont_recruit_1.GetName\].
5. Select Symbiont \[trill_symbiont_recruit_1.GetName\].
6. Back.
7. Exit.

## Option 1 of 7: Select Symbiont \[trill_symbiont_recruit_1.GetName\].

Button text key: `STH_trill_mechanics.20.a`

### Shows if

The option is only shown if:

- Target "trill symbiont recruit 1" exists

### Effects

- **Target "trill symbiont recruit 1":**
  - **Set Timed Leader Flag:**
    - Flag: Host Ready To Join
    - `days = 4`
- ***Behind the scenes:***
  - Trigger event [STH_trill_mechanics.21](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md)

### Triggers events

- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md) (`STH_trill_mechanics.21`)

### Flags set

`host_ready_to_join`

## Option 2 of 7: Select Symbiont \[trill_symbiont_recruit_2.GetName\].

Button text key: `STH_trill_mechanics.20.b`

### Shows if

The option is only shown if:

- Target "trill symbiont recruit 2" exists

### Effects

- **Target "trill symbiont recruit 2":**
  - **Set Timed Leader Flag:**
    - Flag: Host Ready To Join
    - `days = 4`
- ***Behind the scenes:***
  - Trigger event [STH_trill_mechanics.21](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md)

### Triggers events

- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md) (`STH_trill_mechanics.21`)

### Flags set

`host_ready_to_join`

## Option 3 of 7: Select Symbion \[trill_symbiont_recruit_3.GetName\].

Button text key: `STH_trill_mechanics.20.c`

### Shows if

The option is only shown if:

- Target "trill symbiont recruit 3" exists

### Effects

- **Target "trill symbiont recruit 3":**
  - **Set Timed Leader Flag:**
    - Flag: Host Ready To Join
    - `days = 4`
- ***Behind the scenes:***
  - Trigger event [STH_trill_mechanics.21](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md)

### Triggers events

- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md) (`STH_trill_mechanics.21`)

### Flags set

`host_ready_to_join`

## Option 4 of 7: Select Symbiont \[trill_symbiont_recruit_1.GetName\].

Button text key: `STH_trill_mechanics.20.a`

### Shows if

The option is only shown if:

- Target "trill symbiont recruit 4" exists

### Effects

- **Target "trill symbiont recruit 4":**
  - **Set Timed Leader Flag:**
    - Flag: Host Ready To Join
    - `days = 4`
- ***Behind the scenes:***
  - Trigger event [STH_trill_mechanics.21](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md)

### Triggers events

- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md) (`STH_trill_mechanics.21`)

### Flags set

`host_ready_to_join`

## Option 5 of 7: Select Symbiont \[trill_symbiont_recruit_1.GetName\].

Button text key: `STH_trill_mechanics.20.a`

### Shows if

The option is only shown if:

- Target "trill symbiont recruit 5" exists

### Effects

- **Target "trill symbiont recruit 5":**
  - **Set Timed Leader Flag:**
    - Flag: Host Ready To Join
    - `days = 4`
- ***Behind the scenes:***
  - Trigger event [STH_trill_mechanics.21](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md)

### Triggers events

- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md) (`STH_trill_mechanics.21`)

### Flags set

`host_ready_to_join`

## Option 6 of 7: Back.

Button text key: `STH_trill_mechanics.10.y`

### Effects

- Trigger event [STH_trill_mechanics.9](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md)

### Triggers events

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)

## Option 7 of 7: Exit.

Button text key: `STH_trill_mechanics.10.z`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"talkingToTSC"*

## Triggered By (2)

Events that fire this event:

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`) - via option 4 "Begin the joining ritual."
- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.10.md) (`STH_trill_mechanics.10`) - via option 4 "Begin the joining ritual."

## Triggers (2)

Events this event fires:

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`) - from option 6
- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md) (`STH_trill_mechanics.21`) - from option 1, option 2, option 3, option 4, option 5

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
- depth 9: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)
- depth 10: [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.20.md) (`STH_trill_mechanics.20`) <- **this event**

## Flags set by this event

`host_ready_to_join`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
