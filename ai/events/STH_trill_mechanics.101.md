# Emergency Joining a Success

- **Type:** Event
- **ID:** `STH_trill_mechanics.101`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.101](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** Emergency Joining a Success (text key `STH_trill_mechanics.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_trillSymbiosis` ([image](https://www.stnewhorizons.org/pictures/trillSymbiosis.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description

Our surgeons have confirmed that the joining has been completed successfully.

\[new_trill_leader.GetName\] will continue the legacy as the new host.

## Trigger Conditions

The event can only fire if:

- The source exists
- The source's source exists

## Options (1)

1. Excellent News.

## Option 1 of 1: Excellent News.

Button text key: `STH_trill_mechanics.101.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Set leader flag *"joinedWith@Root.FromFrom"*
    - Set leader flag *"symbiont_host_joined"*
    - Gain trait: **Joined Trill**
    - **Rename:**
      - Key: \[This.GetFirstName\] \[Root.From.GetName\]
      - Variable String: \[This.GetFirstName\]
      - Variable String: \[Root.From.GetName\]
    - Remember this as target *"new_trill_leader"*
  - **The source's source:**
    - Set leader flag *"symbiont_host_joined"*
    - Set leader flag *"joinedTo@Root.From"*
    - **Depending on:**
      - Trigger: Has Total Skill
      - **1:**
        - **The root scope -> The source:**
          - +1 Add Skill
      - **2:**
        - **The root scope -> The source:**
          - +2 Add Skill
      - **3:**
        - **The root scope -> The source:**
          - +3 Add Skill
      - **4:**
        - **The root scope -> The source:**
          - +4 Add Skill
      - **5:**
        - **The root scope -> The source:**
          - +5 Add Skill
      - **6:**
        - **The root scope -> The source:**
          - +6 Add Skill
      - **7:**
        - **The root scope -> The source:**
          - +7 Add Skill
      - **8:**
        - **The root scope -> The source:**
          - +8 Add Skill
      - **9:**
        - **The root scope -> The source:**
          - +9 Add Skill
      - **10:**
        - **The root scope -> The source:**
          - +10 Add Skill
  - **Target "deadLeaderTemp":**
    - **Kill leader:**
      - Show Notification: **no**

### Flags set

`joinedTo@Root.From`, `joinedWith@Root.FromFrom`, `symbiont_host_joined`

## Triggered By (1)

Events that fire this event:

- [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.110.md) (`STH_trill_mechanics.110`) - via option 1 "Search for a new symbiont."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.110.md) (`STH_trill_mechanics.110`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.110.md) (`STH_trill_mechanics.110`)
- depth 1: [Emergency Joining a Success](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.101.md) (`STH_trill_mechanics.101`) <- **this event**
- depth 1: [Death of a Symbiont](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.102.md) (`STH_trill_mechanics.102`)

## Flags set by this event

`joinedTo@Root.From`, `joinedWith@Root.FromFrom`, `symbiont_host_joined`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
