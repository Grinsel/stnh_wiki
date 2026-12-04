# Host found within \[Root.GetName\]

- **Type:** Event
- **ID:** `STH_trill_mechanics.106`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.106](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** Host found within \[Root.GetName\] (text key `STH_trill_mechanics.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_trillNewHost` ([image](https://www.stnewhorizons.org/pictures/trillNewLeader.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description

In a fortunate turn of events, there was an available and willing Trill in the versinity of the Symbiont, the joining was successful and although they will need time to adapt to a process they were not prepared for.

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"replacement_host"* is set
  - Remember this as target *"replacement_host"*

## Options (1)

1. Excellent News.

## Option 1 of 1: Excellent News.

Button text key: `STH_trill_mechanics.106.a`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**
  - **Target "replacement host":**
    - Set leader flag *"joinedWith@Root.From"*
    - Set leader flag *"trill_host_joined"*
    - Gain trait: **Joined Trill**
    - **Rename:**
      - Key: \[This.GetFirstName\] \[Root.From.GetName\]
      - Variable String: \[This.GetFirstName\]
      - Variable String: \[Root.From.GetName\]
  - **The source:**
    - Set leader flag *"symbiont_host_joined"*
    - Set leader flag *"joinedTo@fromfrom"*
    - **Depending on:**
      - Trigger: Has Total Skill
      - **1:**
        - **Target "replacement host":**
          - +1 Add Skill
      - **2:**
        - **Target "replacement host":**
          - +2 Add Skill
      - **3:**
        - **Target "replacement host":**
          - +3 Add Skill
      - **4:**
        - **Target "replacement host":**
          - +4 Add Skill
      - **5:**
        - **Target "replacement host":**
          - +5 Add Skill
      - **6:**
        - **Target "replacement host":**
          - +6 Add Skill
      - **7:**
        - **Target "replacement host":**
          - +7 Add Skill
      - **8:**
        - **Target "replacement host":**
          - +8 Add Skill
      - **9:**
        - **Target "replacement host":**
          - +9 Add Skill
      - **10:**
        - **Target "replacement host":**
          - +10 Add Skill

### Flags set

`joinedTo@fromfrom`, `joinedWith@Root.From`, `symbiont_host_joined`, `trill_host_joined`

## Triggered By (1)

Events that fire this event:

- [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.100.md) (`STH_trill_mechanics.100`) - via option 1 "Search for any available Trill hosts."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.100.md) (`STH_trill_mechanics.100`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.100.md) (`STH_trill_mechanics.100`)
- depth 1: [Death of a Host](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.103.md) (`STH_trill_mechanics.103`)
- depth 1: [Joining Successful](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.105.md) (`STH_trill_mechanics.105`)
- depth 1: [Host found within \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.106.md) (`STH_trill_mechanics.106`) <- **this event**

## Flags set by this event

`joinedTo@fromfrom`, `joinedWith@Root.From`, `symbiont_host_joined`, `trill_host_joined`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
