# STH_technology.3

- **Type:** Event
- **ID:** `STH_technology.3`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Earth Or Ufp Story Empire: **yes**
- **None of the following:**
  - Country flag *"decision_tech_engineering_03507"* is set
  - Country flag *"decision_tech_engineering_03505"* is set
  - Country flag *"decision_tech_engineering_03508"* is set
  - Country flag *"decision_tech_engineering_12508"* is set
  - Country flag *"decision_tech_engineering_22321"* is set
  - Country flag *"decision_tech_engineering_03525"* is set
  - Country flag *"decision_tech_engineering_03526"* is set
  - Country flag *"decision_tech_physics_holodeck_26"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has researched **Light Cruiser Advanced Prototype**
  - **Not:** Country flag *"decision_tech_engineering_03507"* is set
- **Then do:**
  - Trigger event [STH_technology.1200](https://www.stnewhorizons.org/ai/events/STH_technology.1200.md) after 2 days
  - Set country flag *"decision_tech_engineering_03507"*
- **If the following is true:**
  - Has researched **Long-Range Explorer Advanced Prototype**
  - **Not:** Country flag *"decision_tech_engineering_03505"* is set
- **Then do:**
  - Trigger event [STH_technology.1201](https://www.stnewhorizons.org/ai/events/STH_technology.1201.md) after 2 days
  - Set country flag *"decision_tech_engineering_03505"*
- **If the following is true:**
  - Has researched **Multi-Mission Cruiser Advanced Prototype**
  - **Not:** Country flag *"decision_tech_engineering_03508"* is set
- **Then do:**
  - Trigger event [STH_technology.1202](https://www.stnewhorizons.org/ai/events/STH_technology.1202.md) after 2 days
  - Set country flag *"decision_tech_engineering_03508"*
- **If the following is true:**
  - Has researched **Ares Project**
  - **Not:** Country flag *"decision_tech_engineering_12508"* is set
- **Then do:**
  - Trigger event [STH_technology.1203](https://www.stnewhorizons.org/ai/events/STH_technology.1203.md) after 2 days
  - Set country flag *"decision_tech_engineering_12508"*
- **If the following is true:**
  - Has researched **Advanced Cruiser Prototype**
  - **Not:** Country flag *"decision_tech_engineering_22321"* is set
- **Then do:**
  - Trigger event [STH_technology.1204](https://www.stnewhorizons.org/ai/events/STH_technology.1204.md) after 2 days
  - Set country flag *"decision_tech_engineering_22321"*
- **If the following is true:**
  - Has researched **Advanced Exploration Cruiser Prototype**
  - **Not:** Country flag *"decision_tech_engineering_03525"* is set
- **Then do:**
  - Trigger event [STH_technology.1205](https://www.stnewhorizons.org/ai/events/STH_technology.1205.md) after 2 days
  - Set country flag *"decision_tech_engineering_03525"*
- **If the following is true:**
  - Has researched **Advanced Heavy Escort Prototype**
  - **Not:** Country flag *"decision_tech_engineering_03526"* is set
- **Then do:**
  - Trigger event [STH_technology.1206](https://www.stnewhorizons.org/ai/events/STH_technology.1206.md) after 2 days
  - Set country flag *"decision_tech_engineering_03526"*
- **If the following is true:**
  - Has researched **Holodeck**
  - **Not:** Country flag *"decision_tech_physics_holodeck_26"* is set
- **Then do:**
  - Trigger event [STH_technology.1500](https://www.stnewhorizons.org/ai/events/STH_technology.1500.md) after 2 days
  - Set country flag *"decision_tech_physics_holodeck_26"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_three_month_tech_check`

## Triggers (8)

Events this event fires:

- [Light Cruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1200.md) (`STH_technology.1200`) - from the event's own effects (not a specific option)
- [Long-Range Explorer Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1201.md) (`STH_technology.1201`) - from the event's own effects (not a specific option)
- [Multi-Mission Vessel Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1202.md) (`STH_technology.1202`) - from the event's own effects (not a specific option)
- [Heavy Cruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1203.md) (`STH_technology.1203`) - from the event's own effects (not a specific option)
- [Advanced Cruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1204.md) (`STH_technology.1204`) - from the event's own effects (not a specific option)
- [Exploration Cruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1205.md) (`STH_technology.1205`) - from the event's own effects (not a specific option)
- [Heavy Escort Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1206.md) (`STH_technology.1206`) - from the event's own effects (not a specific option)
- [`STH_technology.1500`](https://www.stnewhorizons.org/ai/events/STH_technology.1500.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`STH_technology.3`](https://www.stnewhorizons.org/ai/events/STH_technology.3.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.3`](https://www.stnewhorizons.org/ai/events/STH_technology.3.md) <- **this event**
- depth 1: [Light Cruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1200.md) (`STH_technology.1200`)
- depth 1: [Long-Range Explorer Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1201.md) (`STH_technology.1201`)
- depth 1: [Multi-Mission Vessel Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1202.md) (`STH_technology.1202`)
- depth 1: [Heavy Cruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1203.md) (`STH_technology.1203`)
- depth 1: [Advanced Cruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1204.md) (`STH_technology.1204`)
- depth 1: [Exploration Cruiser Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1205.md) (`STH_technology.1205`)
- depth 1: [Heavy Escort Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1206.md) (`STH_technology.1206`)
- depth 1: [`STH_technology.1500`](https://www.stnewhorizons.org/ai/events/STH_technology.1500.md)
- depth 2: [Virtuoso](https://www.stnewhorizons.org/ai/events/STH_technology.1501.md) (`STH_technology.1501`)

## Flags set by this event

`decision_tech_engineering_03505`, `decision_tech_engineering_03507`, `decision_tech_engineering_03508`, `decision_tech_engineering_03525`, `decision_tech_engineering_03526`, `decision_tech_engineering_12508`, `decision_tech_engineering_22321`, `decision_tech_physics_holodeck_26`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
