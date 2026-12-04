# Victory over Control

- **Type:** Event
- **ID:** `STH_control.154`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.154](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.154)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** Victory over Control (text key `STH_control.154.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_battleAI` ([image](https://www.stnewhorizons.org/pictures/battleAI.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

Congratulations, our brave crew have managed to defeat all enemy ships taken over by the AI Control.

The lead ship NCIA-93 is still intact and our scientists believe there is still enough left of the original systems that will allow us to reclaim the vessel and add it to the fleet.

## Trigger Conditions

The event can only fire if:

- Country flag *"aicrisis_resolved_forcefully"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"ai_crisis_complete"*
- Remove country flag *"aicrisis_resolved_forcefully"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"replaced_ai"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- **Create a new fleet:**
  - **Settings:**
    - Can Upgrade: **no**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
  - Name: USS Mod'In
  - **Effect:**
    - +100 Set Aggro Range
    - Transfer ownership to: The root scope -> The owner
    - Set fleet flag *"section31_reward"*
    - Remember this as target *"section31_reward"*
    - **Create a new ship:**
      - Name: Mod'In NCIA-93
      - Design: Modi'in Class
      - Graphical Culture: In Federation
    - **Set Location:**
      - **Target:** root.capital_scope
      - +100 Distance
      - +100 Angle

## Options (1)

1. A fine reward.

## Option 1 of 1: A fine reward.

Button text key: `STH_control.154.a`

### Effects

- Set country flag *"modin_class_unlocked"*
- Set country flag *"ai_crisis_complete"*
- **Give Technology:**
  - Tech: Uraei Network

### Flags set

`ai_crisis_complete`, `modin_class_unlocked`

## Triggered By (1)

Events that fire this event:

- [Major Fleet victory](https://www.stnewhorizons.org/ai/events/STH_control.153.md) (`STH_control.153`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Major Fleet victory](https://www.stnewhorizons.org/ai/events/STH_control.153.md) (`STH_control.153`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Major Fleet victory](https://www.stnewhorizons.org/ai/events/STH_control.153.md) (`STH_control.153`)
- depth 1: [Victory over Control](https://www.stnewhorizons.org/ai/events/STH_control.154.md) (`STH_control.154`) <- **this event**

## Flags set by this event

`ai_crisis_complete`, `modin_class_unlocked`, `section31_reward`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
