# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.600`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.600](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.600)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:distressLocation`
- **Picture:** `sth_GFX_evt_spaceBattle2` ([image](https://www.stnewhorizons.org/pictures/spaceBattle2.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

Arriving at the source of the distress call near \[From.GetName\], the \[Root.GetFleetName\] has come across a freighter in the \[Root.Owner.Capital.GetName\] Cargo Service under attack by \[pirateOwner.GetSpeciesName\] pirates.

While the \[pirateOwner.GetSpeciesName\] ships do not respond to hails, the \[Root.Owner.GetCaptainTitle\] of the freighter appears on the \[Root.GetFleetName\]'s viewscreen disheveled and injured.

'Thank you for answering our distress call \[Root.Owner.GetCaptainTitle\]. We've been chased halfway across the system by these pirates. We're carrying duranium ore, they must be after it!'

While the \[Root.GetFleetName\] is armed for its own defence, it's not clear whether it would be sufficient to fend off the \[pirateOwner.GetSpeciesName\] pirates.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Random Relation:**
    - **Where:**
      - Is at war with ROOT -> Owner OR Has Closed Borders: ROOT.Owner
      - Has Normal Events: **yes**
      - Is a normal country
    - Remember this as target *"pirateOwner"*

## Options (2)

1. Defend the freighter.
2. Cover the freighter's retreat.

## Option 1 of 2: Defend the freighter.

Button text key: `STH_distress_call_event.600.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - **Modifier:**
        - `factor = 1.25`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.75`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Has Total Skill: at least 5
      - Trigger event [STH_distress_call_event.601](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.601.md)
    - **10:**
      - Trigger event [STH_distress_call_event.602](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.602.md)

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.601.md) (`STH_distress_call_event.601`)
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.602.md) (`STH_distress_call_event.602`)

## Option 2 of 2: Cover the freighter's retreat.

Button text key: `STH_distress_call_event.600.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 1.25`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.75`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Has Total Skill: at least 5
      - Trigger event [STH_distress_call_event.603](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.603.md)
    - **10:**
      - Trigger event [STH_distress_call_event.604](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.604.md)

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.603.md) (`STH_distress_call_event.603`)
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.604.md) (`STH_distress_call_event.604`)

## Triggers (4)

Events this event fires:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.601.md) (`STH_distress_call_event.601`) - from option 1
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.602.md) (`STH_distress_call_event.602`) - from option 1
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.603.md) (`STH_distress_call_event.603`) - from option 2
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.604.md) (`STH_distress_call_event.604`) - from option 2

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.600.md) (`STH_distress_call_event.600`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.600.md) (`STH_distress_call_event.600`) <- **this event**
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.601.md) (`STH_distress_call_event.601`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.602.md) (`STH_distress_call_event.602`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.603.md) (`STH_distress_call_event.603`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.604.md) (`STH_distress_call_event.604`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
