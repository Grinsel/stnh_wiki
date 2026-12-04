# The \[From.GetAdj\] Response

- **Type:** Event
- **ID:** `envoy_events.10`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.10](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** The \[From.GetAdj\] Response (text key `THEIR_RESPONSE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `envoy_events.txt`

## Description

Political asylum is sacred to us. We cannot countenance giving up those who have done no wrong to the likes of you!

## Options (2)

1. We are saddened to hear this.
2. (Lie) Of course, we understand.

## Option 1 of 2: We are saddened to hear this.

Button text key: `envoy_events.10.A`

### Effects

- Apply modifier **"Diplomatic Corps Ridiculed"** for 3600 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## Option 2 of 2: (Lie) Of course, we understand.

Button text key: `envoy_events.10.B`

**Tooltip:** *Send a special ops team to retrieve the pair. The \[third_party.GetName\] will be displeased.* (key `envoy_events.10.B.tooltip1`)

### Effects

- **Randomly choose one of:**
  - **2:**
    - *The mission is successful.*
    - **Tooltip info:**
      - Small Fixed Influence Reward: **yes**
    - ***Behind the scenes:***
      - **Target "third party":**
        - Trigger event [envoy_events.11](https://www.stnewhorizons.org/ai/events/envoy_events.11.md) after 63 days
    - **Modifier:**
      - `factor = 1.5`
      - Is Militarist
    - **Modifier:**
      - `factor = 0.75`
      - Is Pacifist
    - **Modifier:**
      - `factor = 0.75`
      - **Target "third party":**
        - Is Militarist
    - **Modifier:**
      - `factor = 1.5`
      - **Target "third party":**
        - Is Pacifist
    - **Modifier:**
      - `factor = 1.5`
      - Relative power: \[{"who":"event_target:third_party"},{"value":{"\>=":"superior"}}\]
    - **Modifier:**
      - `factor = 1.5`
      - Relative power: \[{"who":"event_target:third_party"},{"value":"overwhelming"}\]
    - **Modifier:**
      - `factor = 0.75`
      - Relative power: \[{"who":"event_target:third_party"},{"value":{"\<=":"inferior"}}\]
    - **Modifier:**
      - `factor = 0.75`
      - Relative power: \[{"who":"event_target:third_party"},{"value":"pathetic"}\]
    - **Modifier:**
      - `factor = 1.5`
      - **Target "third party":**
        - **Opinion Level:**
          - Who: Root
          - Level: at least good
    - **Modifier:**
      - `factor = 0.75`
      - **Target "third party":**
        - **Opinion Level:**
          - Who: Root
          - Level: at most poor
  - **1:**
    - *The mission ends in failure.*
    - **Tooltip info:**
      - Apply modifier **"Failed Special Ops Mission"** for 3600 days
    - ***Behind the scenes:***
      - **Target "third party":**
        - Trigger event [envoy_events.13](https://www.stnewhorizons.org/ai/events/envoy_events.13.md) after 63 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - **Target "third party":**
    - **Opinion Level:**
      - Who: Root
      - Level: at most poor
- **Blocked** if
  - **Target "third party":**
    - **Opinion Level:**
      - Who: Root
      - Level: at least good
- **Less likely (x0.5)** if Is Pacifist
- **More likely (x1.5)** if
  - Relative power: \[{"who":"event_target:third_party"},{"value":{"\>=":"superior"}}\]
- **Less likely (x0.75)** if
  - Relative power: \[{"who":"event_target:third_party"},{"value":{"\<=":"inferior"}}\]

### Triggers events

- [\[From.GetAdj\] Special Ops Mission](https://www.stnewhorizons.org/ai/events/envoy_events.11.md) (`envoy_events.11`)
- [\[From.GetAdj\] Special Ops Mission Thwarted](https://www.stnewhorizons.org/ai/events/envoy_events.13.md) (`envoy_events.13`)

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/envoy_events.8.md) (`envoy_events.8`) - via option 2 "No way! \[event_envoy.GetSheHeCap\] \[event_envoy.GetIsAre\] under our protection."

## Triggers (2)

Events this event fires:

- [\[From.GetAdj\] Special Ops Mission](https://www.stnewhorizons.org/ai/events/envoy_events.11.md) (`envoy_events.11`) - from option 2
- [\[From.GetAdj\] Special Ops Mission Thwarted](https://www.stnewhorizons.org/ai/events/envoy_events.13.md) (`envoy_events.13`) - from option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Star-Crossed Lovers](https://www.stnewhorizons.org/ai/events/envoy_events.7.md) (`envoy_events.7`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Star-Crossed Lovers](https://www.stnewhorizons.org/ai/events/envoy_events.7.md) (`envoy_events.7`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/envoy_events.8.md) (`envoy_events.8`)
- depth 2: [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.10.md) (`envoy_events.10`) <- **this event**
- depth 2: [The \[From.GetAdj\] Response](https://www.stnewhorizons.org/ai/events/envoy_events.9.md) (`envoy_events.9`)
- depth 3: [\[From.GetAdj\] Special Ops Mission](https://www.stnewhorizons.org/ai/events/envoy_events.11.md) (`envoy_events.11`)
- depth 3: [\[From.GetAdj\] Special Ops Mission Thwarted](https://www.stnewhorizons.org/ai/events/envoy_events.13.md) (`envoy_events.13`)
- depth 4: [Special Ops Mission Successful](https://www.stnewhorizons.org/ai/events/envoy_events.12.md) (`envoy_events.12`)
- depth 4: [Special Ops Mission Unsuccessful](https://www.stnewhorizons.org/ai/events/envoy_events.14.md) (`envoy_events.14`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
