# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.1`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:distressLocation`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

A distress call has been detected originating from \[distressLocation.GetName\] in the \[distressLocation.Solar_System.GetName\] system.

## Trigger Conditions

The event can only fire if:

- Years passed: more than 5
- Has Normal Events: **yes**
- Is a normal country
- Is player-controlled
- **Any Planet Within Border:**
  - **The star system:**
    - **None of the following:**
      - **Any System Planet:**
        - Is the same as The root scope -> The capital planet
  - Is not a colony
  - Is Star: **no**
- **Not:** Country flag *"distress_call_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Planet Within Border:**
  - **Where:**
    - **The star system:**
      - **None of the following:**
        - **Any System Planet:**
          - Is the same as The root scope -> The capital planet
    - Is not a colony
    - Is Star: **no**
  - Remember this as target *"distressLocation"*
  - Set planet flag *"distressLocation"* (720 days)
- Set country flag *"distress_call_cooldown"* (3650 days)

## Options (4)

1. Dispatch a rescue mission.
2. We cannot spare the ships.
3. This does not concern us.
4. Send a military vessel.

## Option 1 of 4: Dispatch a rescue mission.

Button text key: `STH_distress_call_event.1.a`

### Effects

- **Enable special project:**
  - Name: Distress Call Near \[distressLocation.GetName\]
  - Owner: Root
  - Location: Event Target:DistressLocation

## Option 2 of 4: We cannot spare the ships.

Button text key: `STH_distress_call_event.1.b`

### Shows if

The option is only shown if:

- Is Xenophile

### Effects

- Small Fixed Unity Cost: **yes**

## Option 3 of 4: This does not concern us.

Button text key: `STH_distress_call_event.1.c`

### Shows if

The option is only shown if:

- Is not Xenophile

## Option 4 of 4: Send a military vessel.

Button text key: `STH_distress_call_event.1.d`

### Effects

- **Enable special project:**
  - Name: Distress Call Near \[distressLocation.GetName\]
  - Owner: Root
  - Location: Event Target:DistressLocation
- **Enable special project:**
  - Name: Distress Call Near \[distressLocation.GetName\]
  - Owner: Root
  - Location: Event Target:DistressLocation

## Triggered By (1)

Events that fire this event:

- [`STH_distress_call_event.5000`](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.5000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_distress_call_event.5000`](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.5000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_distress_call_event.5000`](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.5000.md)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1.md) (`STH_distress_call_event.1`) <- **this event**

## Flags set by this event

`distress_call_cooldown`, `distressLocation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
