# crisis.4099

- **Type:** Event
- **ID:** `crisis.4099`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4099](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4099)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nemesis_crisis_events.txt`

## Trigger Conditions

The event can only fire if:

- *Never*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"declared_crisis"*
- Remember this as target *"new_crisis"*
- Trigger event [crisis.4105](https://www.stnewhorizons.org/ai/events/crisis.4105.md)
- **Every Playable Country:**
  - **Where:**
    - Is player-controlled
    - **Not:** Is the same as The previous scope
  - Trigger event [crisis.4100](https://www.stnewhorizons.org/ai/events/crisis.4100.md)
- **If the following is true:**
  - Has Galactic Custodian: **yes**
- **Then do:**
  - **Random Playable Country:**
    - **Where:**
      - Is Galactic Custodian: **yes**
    - Remember this as target *"community_war_leader"*
    - **Declare War:**
      - **Target:** event_target:new_crisis
      - Name: NAME Declared Crisis War
      - Attacker War Goal: Wg Declared Crisis
  - **Every Playable Country:**
    - **Where:**
      - Is Galactic Custodian: **no**
      - Is AI-controlled
      - Is In Federation With: Event Target:Community War Leader
      - **Opinion Level:**
        - Who: Event Target:Community War Leader
        - Level: at least good
    - Join War: Event Target:Community War Leader
- **Otherwise:**
  - **Random Playable Country:**
    - **Where:**
      - Is a Galactic Community member
      - +1 Galactic Community Rank
    - Remember this as target *"community_war_leader"*
    - **Declare War:**
      - **Target:** event_target:new_crisis
      - Name: NAME Declared Crisis War
      - Attacker War Goal: Wg Declared Crisis
    - **Every Playable Country:**
      - **Where:**
        - Is a Galactic Community member
        - **Not:** Is the same as Target "community war leader"
      - Join War: Event Target:Community War Leader

## Triggers (2)

Events this event fires:

- [Galactic Crisis Declared](https://www.stnewhorizons.org/ai/events/crisis.4100.md) (`crisis.4100`) - from the event's own effects (not a specific option)
- [Community Declares Us "Galactic Crisis"](https://www.stnewhorizons.org/ai/events/crisis.4105.md) (`crisis.4105`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`crisis.4099`](https://www.stnewhorizons.org/ai/events/crisis.4099.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`crisis.4099`](https://www.stnewhorizons.org/ai/events/crisis.4099.md) <- **this event**
- depth 1: [Galactic Crisis Declared](https://www.stnewhorizons.org/ai/events/crisis.4100.md) (`crisis.4100`)
- depth 1: [Community Declares Us "Galactic Crisis"](https://www.stnewhorizons.org/ai/events/crisis.4105.md) (`crisis.4105`)

## Flags set by this event

`declared_crisis`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
