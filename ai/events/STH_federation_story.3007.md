# We have rendezvoused with V'Ger

- **Type:** Event
- **ID:** `STH_federation_story.3007`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3007](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3007)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** We have rendezvoused with V'Ger (text key `STH_federation_story.3007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vgerprobe4` ([image](https://www.stnewhorizons.org/pictures/vger_probe3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The \[vger_confrontation_fleet.GetName\] under the command of \[vger_leader.GetName\] has engaged the V'Ger probe just outside the orbit of Jupiter. Our scientists at Jupiter station have requested to join Captain \[vger_leader.GetName\] in order to better understand the nature of the threat.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set fleet flag *"vger_confrontation_fleet"*
- Remember this as target *"vger_confrontation_fleet"*
- **The leader:**
  - Set leader flag *"vger_leader"*
  - Remember this as target *"vger_leader"*
- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Councilor: **yes**
    - Remember this as target *"society_scientist"*
    - **Set Timed Leader Flag:**
      - Flag: Society Scientist
      - `days = 5`
  - **Pick a random owned leader:**
    - **Where:**
      - Is Councilor: **yes**
      - **Not:** Leader flag *"society_scientist"* is set
    - Remember this as target *"physics_scientist"*
    - **Set Timed Leader Flag:**
      - Flag: Physics Scientist
      - `days = 5`
  - **Pick a random owned leader:**
    - **Where:**
      - Is Councilor: **yes**
      - **None of these:**
        - Leader flag *"society_scientist"* is set
        - Leader flag *"physics_scientist"* is set
    - Remember this as target *"engineering_scientist"*
    - **Set Timed Leader Flag:**
      - Flag: Engineering Scientist
      - `days = 5`

## Options (4)

1. \[vger_leader.GetName\] can handle this alone.
2. Send \[society_scientist.GetName\].
3. Send \[physics_scientist.GetName\].
4. Send \[engineering_scientist.GetName\].

## Option 1 of 4: \[vger_leader.GetName\] can handle this alone.

Button text key: `STH_federation_story.3007.a`

### Effects

- Trigger event [STH_federation_story.3008](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md)
- **The owner:**
  - Set country flag *"vger_no_scientist"*
- Set fleet flag *"vger_no_scientist"*
- **The leader:**
  - Set leader flag *"vger_scientist"*
  - Remember this as target *"vger_scientist"*

### Triggers events

- [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`)

### Flags set

`vger_no_scientist`, `vger_scientist`

## Option 2 of 4: Send \[society_scientist.GetName\].

Button text key: `STH_federation_story.3007.b`

### Effects

- Trigger event [STH_federation_story.3008](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md)
- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"society_scientist"* is set
    - Remember this as target *"vger_scientist"*
    - Set leader flag *"vger_scientist"*

### Triggers events

- [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`)

### Flags set

`vger_scientist`

## Option 3 of 4: Send \[physics_scientist.GetName\].

Button text key: `STH_federation_story.3007.c`

### Effects

- Trigger event [STH_federation_story.3008](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md)
- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"physics_scientist"* is set
    - Remember this as target *"vger_scientist"*
    - Set leader flag *"vger_scientist"*

### Triggers events

- [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`)

### Flags set

`vger_scientist`

## Option 4 of 4: Send \[engineering_scientist.GetName\].

Button text key: `STH_federation_story.3007.d`

### Effects

- Trigger event [STH_federation_story.3008](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md)
- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"engineering_scientist"* is set
    - Remember this as target *"vger_scientist"*
    - Set leader flag *"vger_scientist"*

### Triggers events

- [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`)

### Flags set

`vger_scientist`

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md)
- depth 2: [Mysterious Vessel Detected](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) (`STH_federation_story.3001`)
- depth 3: [`STH_federation_story.3003`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md)
- depth 4: [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md)
- depth 5: [We have rendezvoused with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3007.md) (`STH_federation_story.3007`) <- **this event**

## Flags set by this event

`engineering_scientist`, `physics_scientist`, `society_scientist`, `vger_confrontation_fleet`, `vger_leader`, `vger_no_scientist`, `vger_scientist`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
