# Branch Office Closed

- **Type:** Event
- **ID:** `theFederation.1215`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1215](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1215)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Branch Office Closed (text key `theFederation.1215.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_branch_office_orion` ([image](https://www.stnewhorizons.org/pictures/branch_office_orion.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

It appears our diplomatic approach has been successful and the branch office has been closed down with minimal fuss, the citizens of this world can once again enjoy life without being hassled by this criminal faction.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Target Branch Office World
  - Remember this as target *"target_branch_office_world"*
  - Close Branch Office: **yes**
  - Apply modifier **"Federation Aid Provided"** for 800 days
  - **The owner:**
    - Remember this as target *"target_branch_office_world_owner"*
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

## Options (1)

1. Excellent Work.

## Option 1 of 1: Excellent Work.

Button text key: `theFederation.1215.a`

### Effects

- Small Scaling Unity Reward: **yes**
- **Target "target branch office world owner":**
  - Apply opinion modifier *"opinion_large_boost"* towards Target "united federation of planets"

## Triggered By (1)

Events that fire this event:

- [Incoming Demand!](https://www.stnewhorizons.org/ai/events/theFederation.1214.md) (`theFederation.1214`) - via option 1 "Remove the Office quietly.", option 2 "Remove the Office Angrily."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Clearing Crime](https://www.stnewhorizons.org/ai/events/theFederation.1213.md) (`theFederation.1213`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Clearing Crime](https://www.stnewhorizons.org/ai/events/theFederation.1213.md) (`theFederation.1213`)
- depth 1: [Incoming Demand!](https://www.stnewhorizons.org/ai/events/theFederation.1214.md) (`theFederation.1214`)
- depth 2: [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1215.md) (`theFederation.1215`) <- **this event**
- depth 2: [Branch Office Remains Open!](https://www.stnewhorizons.org/ai/events/theFederation.1216.md) (`theFederation.1216`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
