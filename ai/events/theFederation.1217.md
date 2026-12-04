# Branch Office Closed

- **Type:** Event
- **ID:** `theFederation.1217`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1217](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1217)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Branch Office Closed (text key `theFederation.1217.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_branch_office_orion` ([image](https://www.stnewhorizons.org/pictures/branch_office_orion.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

\[delivering_aid_leader.GeName\] has completed the special operation and closed the branch office down, allowing the citizens of the world to once again go about their lives in peace.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"delivering_aid_leader"* is set
  - Remember this as target *"delivering_aid_leader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Target Branch Office World
  - Remember this as target *"target_branch_office_world"*
  - **Branch Office Owner:**
    - Remember this as target *"target_branch_office_world_owner"*

## Options (1)

1. Success.

## Option 1 of 1: Success.

Button text key: `theFederation.1217.a`

### Effects

- **FROM:**
  - Remember this as target *"target_branch_office_world"*
  - Apply modifier **"Federation Aid Provided"** for 800 days
  - Close Branch Office: **yes**
  - **If the following is true:**
    - Has active modifier **Gang Wars**
  - **Then do:**
    - Remove modifier **"Gang Wars"**
  - **If the following is true:**
    - Has active modifier **Travel Advisory**
  - **Then do:**
    - Remove modifier **"Travel Advisory"**
  - **If the following is true:**
    - Has active modifier **Travel Advisory**
  - **Then do:**
    - Remove modifier **"Substance Abuse"**
  - **If the following is true:**
    - Has active modifier **Mob Rule**
  - **Then do:**
    - Remove modifier **"Mob Rule"**
  - **If the following is true:**
    - Has active modifier **Center of Drug Trade**
  - **Then do:**
    - Remove modifier **"Center of Drug Trade"**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [theFederation.1218](https://www.stnewhorizons.org/ai/events/theFederation.1218.md) after 1 days
      - **FROM:**
        - Set planet flag *"ambush_planet"* (5 days)
    - **30:**

### Triggers events

- [Ambush](https://www.stnewhorizons.org/ai/events/theFederation.1218.md) (`theFederation.1218`)

### Flags set

`ambush_planet`

## Triggers (1)

Events this event fires:

- [Ambush](https://www.stnewhorizons.org/ai/events/theFederation.1218.md) (`theFederation.1218`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1217.md) (`theFederation.1217`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1217.md) (`theFederation.1217`) <- **this event**
- depth 1: [Ambush](https://www.stnewhorizons.org/ai/events/theFederation.1218.md) (`theFederation.1218`)

## Flags set by this event

`ambush_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
