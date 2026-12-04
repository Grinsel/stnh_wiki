# Special Project Completed

- **Type:** Event
- **ID:** `STH_minor_anomaly.501`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.501](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.501)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_alien_virus` ([image](https://www.stnewhorizons.org/pictures/alien_virus.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

The crew of the derelict ship has been found dead, many from life support failure, but others seemingly acted suicidally in their final moments. Some members of our away team have begun to act strangely on their return, and scientist \[Root.GetLeaderName\] has discovered what looks like a brain parasite in one of the scans of the dead.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"anomaly_501_leader"*
- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - **Not:** Is the same as The leader
      - Is Medical Leader: **yes**
    - Remember this as target *"derelictship_doctor"*
    - Remember this globally as target *"derelictship_doctor"*
    - Set leader flag *"derelict_ship_doctor"*
- **The fleet:**
  - Set Event Locked: **yes**

## Options (4)

1. Investigate a cure.
2. Send Doctor \[derelictship_doctor.GetName\].
3. Send a doctor!
4. Quarantine the infected.

## Option 1 of 4: Investigate a cure.

Button text key: `STH_minor_anomaly.501.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The leader:**
      - Is Medical Leader: **yes**
  - **Then do:**
    - Trigger event [STH_minor_anomaly.503](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) after 10 days
  - **If the following is true:**
    - **None of the following:**
      - **The leader:**
        - Is Medical Leader: **yes**
  - **Then do:**
    - **Randomly choose one of:**
      - **50:**
        - Trigger event [STH_minor_anomaly.503](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) after 5 days
      - **30:**
        - Trigger event [STH_minor_anomaly.505](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.505.md) after 7 days
      - **20:**
        - Trigger event [STH_minor_anomaly.506](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.506.md) after 9 days

### Triggers events

- [Chaos Clothed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) (`STH_minor_anomaly.503`)
- [Scarred by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.505.md) (`STH_minor_anomaly.505`)
- [Consumed by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.506.md) (`STH_minor_anomaly.506`)

## Option 2 of 4: Send Doctor \[derelictship_doctor.GetName\].

Button text key: `STH_minor_anomaly.501.b`

### Requires

The option can only be picked if:

- **The owner:**
  - **For any owned leader where:**
    - **Not:** Is the same as Target "anomaly 501 leader"
    - Is Medical Leader: **yes**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: more than 200

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned leader where:**
    - Leader flag *"derelict_ship_doctor"* is set

### Effects

- **The owner:**
  - Medium Fixed Energy Cost: **yes**
  - **Give Specimen:**
    - Key: Decayed Megathrusters
- ***Behind the scenes:***
  - Trigger event [STH_minor_anomaly.503](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) after 5 days
- ***Behind the scenes:***
  - **If the following is true:**
    - **None of the following:**
      - **The owner:**
        - **For any owned leader where:**
          - Leader flag *"derelict_ship_doctor"* is set
    - **The owner:**
      - **For any owned leader where:**
        - **Not:** Is the same as Target "anomaly 501 leader"
        - Is Medical Leader: **yes**
  - **Then do:**
    - **The owner:**
      - **Pick a random owned leader:**
        - **Where:**
          - **Not:** Is the same as The leader
          - Is Medical Leader: **yes**
        - Remember this as target *"derelictship_doctor"*
        - Remember this globally as target *"derelictship_doctor"*
        - Set leader flag *"derelict_ship_doctor"*

### Triggers events

- [Chaos Clothed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) (`STH_minor_anomaly.503`)

### Flags set

`derelict_ship_doctor`

## Option 3 of 4: Send a doctor!

Button text key: `STH_minor_anomaly.501.c`

### Requires

The option can only be picked if:

- **The owner:**
  - **For any owned leader where:**
    - **Not:** Is the same as Target "anomaly 501 leader"
    - Is Medical Leader: **yes**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: more than 200

### Shows if

The option is only shown if:

- **The owner:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"derelict_ship_doctor"* is set

### Effects

- **The owner:**
  - Medium Fixed Energy Cost: **yes**
  - **Give Specimen:**
    - Key: Decayed Megathrusters
- ***Behind the scenes:***
  - Trigger event [STH_minor_anomaly.503](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) after 5 days
- ***Behind the scenes:***
  - **If the following is true:**
    - **None of the following:**
      - **The owner:**
        - **For any owned leader where:**
          - Leader flag *"derelict_ship_doctor"* is set
    - **The owner:**
      - **For any owned leader where:**
        - **Not:** Is the same as Target "anomaly 501 leader"
        - Is Medical Leader: **yes**
  - **Then do:**
    - **The owner:**
      - **Pick a random owned leader:**
        - **Where:**
          - **Not:** Is the same as The leader
          - Is Medical Leader: **yes**
        - Remember this as target *"derelictship_doctor"*
        - Remember this globally as target *"derelictship_doctor"*
        - Set leader flag *"derelict_ship_doctor"*

### Triggers events

- [Chaos Clothed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) (`STH_minor_anomaly.503`)

### Flags set

`derelict_ship_doctor`

## Option 4 of 4: Quarantine the infected.

Button text key: `STH_minor_anomaly.501.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_minor_anomaly.504](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.504.md) after 5 days
- **The owner:**
  - **Give Specimen:**
    - Key: Decayed Megathrusters

### Triggers events

- [Severed Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.504.md) (`STH_minor_anomaly.504`)

## Triggers (4)

Events this event fires:

- [Chaos Clothed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) (`STH_minor_anomaly.503`) - from option 1, option 2, option 3
- [Severed Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.504.md) (`STH_minor_anomaly.504`) - from option 4
- [Scarred by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.505.md) (`STH_minor_anomaly.505`) - from option 1
- [Consumed by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.506.md) (`STH_minor_anomaly.506`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.501.md) (`STH_minor_anomaly.501`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.501.md) (`STH_minor_anomaly.501`) <- **this event**
- depth 1: [Chaos Clothed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) (`STH_minor_anomaly.503`)
- depth 1: [Severed Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.504.md) (`STH_minor_anomaly.504`)
- depth 1: [Scarred by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.505.md) (`STH_minor_anomaly.505`)
- depth 1: [Consumed by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.506.md) (`STH_minor_anomaly.506`)

## Flags set by this event

`derelict_ship_doctor`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
