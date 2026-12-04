# Clearing Crime

- **Type:** Event
- **ID:** `theFederation.1213`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1213](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1213)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Clearing Crime (text key `theFederation.1213.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_branch_office_orion` ([image](https://www.stnewhorizons.org/pictures/branch_office_orion.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

\[delivering_aid_leader.GetName\] has reported back from \[target_branch_office_world.GetName\] and has confirmed that a criminal branch office has been opened in this world, raising crime rates and causing harm to the local population of Federation citizens. They recommend reaching out to \[target_branch_office_world_owner.GetName\] and if that fails sending a force in to clear the branch by force.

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

1. Demand the Branch be closed.

## Option 1 of 1: Demand the Branch be closed.

Button text key: `theFederation.1213.a`

### Effects

- **Target "target branch office world owner":**
  - Trigger event [theFederation.1214](https://www.stnewhorizons.org/ai/events/theFederation.1214.md) after 2 days

### Triggers events

- [Incoming Demand!](https://www.stnewhorizons.org/ai/events/theFederation.1214.md) (`theFederation.1214`)

## Triggers (1)

Events this event fires:

- [Incoming Demand!](https://www.stnewhorizons.org/ai/events/theFederation.1214.md) (`theFederation.1214`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Clearing Crime](https://www.stnewhorizons.org/ai/events/theFederation.1213.md) (`theFederation.1213`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Clearing Crime](https://www.stnewhorizons.org/ai/events/theFederation.1213.md) (`theFederation.1213`) <- **this event**
- depth 1: [Incoming Demand!](https://www.stnewhorizons.org/ai/events/theFederation.1214.md) (`theFederation.1214`)
- depth 2: [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1215.md) (`theFederation.1215`)
- depth 2: [Branch Office Remains Open!](https://www.stnewhorizons.org/ai/events/theFederation.1216.md) (`theFederation.1216`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
