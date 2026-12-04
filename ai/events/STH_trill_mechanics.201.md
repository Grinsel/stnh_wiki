# STH_trill_mechanics.201

- **Type:** Event
- **ID:** `STH_trill_mechanics.201`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.201](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_trill_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"temp_trill_flag"* is set
  - Remember this as target *"random_host"*
- **Create a new leader:**
  - Name:
  - Species: Event Target:SymbiontSpecies
  - Class: Envoy
  - Event Leader: **yes**
  - Skip Background Generation: **yes**
  - Can Manually Change Location: **no**
  - Hide Leader: **yes**
  - **Effect:**
    - Remember this as target *"symbiont"*
- **The newly created leader:**
  - Remember this as target *"random_symbiont"*
- **Target "random host":**
  - Set leader flag *"joinedWith@event_target:random_symbiont"*
  - Set leader flag *"trill_host_joined"*
  - Gain trait: **Joined Trill**
  - **Rename:**
    - Key: \[This.GetFirstName\] \[Root.From.GetName\]
    - Variable String: \[This.GetFirstName\]
    - Variable String: \[Root.From.GetName\]
- **Target "random symbiont":**
  - Set leader flag *"symbiont_host_joined"*
  - Set leader flag *"joinedTo@event_target:replacement_host"*
  - **Depending on:**
    - Trigger: Has Total Skill
    - **1:**
      - **Target "newHost":**
        - +1 Add Skill
    - **2:**
      - **Target "newHost":**
        - +2 Add Skill
    - **3:**
      - **Target "newHost":**
        - +3 Add Skill
    - **4:**
      - **Target "newHost":**
        - +4 Add Skill
    - **5:**
      - **Target "newHost":**
        - +5 Add Skill
    - **6:**
      - **Target "newHost":**
        - +6 Add Skill
    - **7:**
      - **Target "newHost":**
        - +7 Add Skill
    - **8:**
      - **Target "newHost":**
        - +8 Add Skill
    - **9:**
      - **Target "newHost":**
        - +9 Add Skill
    - **10:**
      - **Target "newHost":**
        - +10 Add Skill

## Triggered By (1)

Events that fire this event:

- [`STH_trill_mechanics.200`](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.200.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_trill_mechanics.200`](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.200.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_trill_mechanics.200`](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.200.md)
- depth 1: [`STH_trill_mechanics.201`](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.201.md) <- **this event**

## Flags set by this event

`joinedTo@event_target:replacement_host`, `joinedWith@event_target:random_symbiont`, `symbiont_host_joined`, `trill_host_joined`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
