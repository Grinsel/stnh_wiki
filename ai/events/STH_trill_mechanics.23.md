# A new lifetime of memories begins

- **Type:** Event
- **ID:** `STH_trill_mechanics.23`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.23](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** A new lifetime of memories begins (text key `STH_trill_mechanics.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_trillSymbiosis` ([image](https://www.stnewhorizons.org/pictures/trillSymbiosis.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description

A day to celebrate, the joining of the Trill Host \[trill_host.GetFirstName\] and Trill Symbiont \[trill_symbiont.GetName\] has been a success, the new indiviual will now be known as \[fromfrom.GetFirstName\] \[Root.From.GetName\] and they will continue the legacy of the previous hosts.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"host_ready_to_join"* is set
  - Remember this as target *"joining_host"*

## Options (1)

1. The joining is complete.

## Option 1 of 1: The joining is complete.

Button text key: `STH_trill_mechanics.23.a`

### Effects

- **The source's source:**
  - Set leader flag *"joinedWith@Root.From"*
  - Set leader flag *"joinedWith@event_target:joining_host"*
  - Set leader flag *"trill_host_joined"*
  - Gain trait: **Joined Trill**
  - **Rename:**
    - Key: \[This.GetFirstName\] \[Root.From.GetName\]
    - Variable String: \[This.GetFirstName\]
    - Variable String: \[Root.From.GetName\]
  - Remember this as target *"trill_host"*
- **Target "joining host":**
  - Set leader flag *"symbiont_host_joined"*
  - Set leader flag *"joinedTo@Root.FromFrom"*
  - Remember this as target *"trill_symbiont"*
  - **Depending on:**
    - Trigger: Has Total Skill
    - **1:**
      - **The root scope -> The source's source:**
        - +1 Add Skill
    - **2:**
      - **The root scope -> The source's source:**
        - +2 Add Skill
    - **3:**
      - **The root scope -> The source's source:**
        - +3 Add Skill
    - **4:**
      - **The root scope -> The source's source:**
        - +4 Add Skill
    - **5:**
      - **The root scope -> The source's source:**
        - +5 Add Skill
    - **6:**
      - **The root scope -> The source's source:**
        - +6 Add Skill
    - **7:**
      - **The root scope -> The source's source:**
        - +7 Add Skill
    - **8:**
      - **The root scope -> The source's source:**
        - +8 Add Skill
    - **9:**
      - **The root scope -> The source's source:**
        - +9 Add Skill
    - **10:**
      - **The root scope -> The source's source:**
        - +10 Add Skill

### Flags set

`joinedTo@Root.FromFrom`, `joinedWith@event_target:joining_host`, `joinedWith@Root.From`, `symbiont_host_joined`, `trill_host_joined`

## Triggered By (1)

Events that fire this event:

- [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md) (`STH_trill_mechanics.21`) - via option 1 "\[trill_host_recruit_1.GetName\].", option 2 "\[trill_host_recruit_2.GetName\].", option 3 "\[trill_host_recruit_3.GetName\].", option 4 "\[trill_host_recruit_4.GetName\].", option 5 "\[trill_host_recruit_5.GetName\]."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 10: [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.20.md) (`STH_trill_mechanics.20`)
- depth 11: [The Trill Joining](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.21.md) (`STH_trill_mechanics.21`)
- depth 12: [A new lifetime of memories begins](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.23.md) (`STH_trill_mechanics.23`) <- **this event**

## Flags set by this event

`joinedTo@Root.FromFrom`, `joinedWith@event_target:joining_host`, `joinedWith@Root.From`, `symbiont_host_joined`, `trill_host_joined`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
