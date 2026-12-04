# The law of three

- **Type:** Event
- **ID:** `STH_cause_effect.14`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.14](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.14)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** The law of three (text key `STH_cause_effect.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Just as before the officer reports that something is emerging from the distortion and an unidentified starship emerges. The ship is on a collision course with the \[cause_effect_leader.GetName\], just a few seconds from impact and the helm still fails to respond. There is no response when the \[cause_effect_leader.GetName\] hails the other ship. The Captain asks for suggestions. Someone suggests putting the engines into full reverse in a bid to avoid the collision, while the Science Officer alternatively suggests using the tractor beam to alter the ship's trajectory, suddenly the Captain spies the commander out of the corner of his eye. His rank insignia with 3 markers there for all to see. 'Commander what do you suggest' The Commander boldly declares - blow the main shuttle bay doors.

## Description variant 2 of 2

Just as before the officer reports that something is emerging from the distortion and an unidentified starship emerges. The ship is on a collision course with the \[cause_effect_leader.GetName\], just a few seconds from impact and the helm still fails to respond. There is no response when the \[cause_effect_leader.GetName\] hails the other ship. The Captain asks for suggestions. Someone suggests putting the engines into full reverse in a bid to avoid the collision, while the Science Officer alternatively suggests using the tractor beam to alter the ship's trajectory, the Captain looks around for inspiration and at the last minute sees the commander out of the corner of his eye. His rank insignia with 3 markers there for all to see. 'Commander what do you suggest' The Commander takes a second and then says - blow the main shuttle bay doors.

## Options (4)

1. Blow the shuttle bay doors.
2. Blow the shuttle bay doors.
3. The tractor beam has never failed us.
4. Full reverse has to be the answer.

## Option 1 of 4: Blow the shuttle bay doors.

Button text key: `STH_cause_effect.14.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"STH_CnE_loop_1"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **65:**
      - Trigger event [STH_cause_effect.15](https://www.stnewhorizons.org/ai/events/STH_cause_effect.15.md)
    - **30:**
      - Trigger event [STH_cause_effect.16](https://www.stnewhorizons.org/ai/events/STH_cause_effect.16.md)
    - **5:**
      - Trigger event [STH_cause_effect.17](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md)

### Triggers events

- [Back to the future](https://www.stnewhorizons.org/ai/events/STH_cause_effect.15.md) (`STH_cause_effect.15`)
- [Free from the loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.16.md) (`STH_cause_effect.16`)
- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md) (`STH_cause_effect.17`)

## Option 2 of 4: Blow the shuttle bay doors.

Button text key: `STH_cause_effect.14.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"STH_CnE_loop_2"* is set

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **65:**
      - Trigger event [STH_cause_effect.15](https://www.stnewhorizons.org/ai/events/STH_cause_effect.15.md)
    - **30:**
      - Trigger event [STH_cause_effect.16](https://www.stnewhorizons.org/ai/events/STH_cause_effect.16.md)
    - **5:**
      - Trigger event [STH_cause_effect.17](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md)

### Triggers events

- [Back to the future](https://www.stnewhorizons.org/ai/events/STH_cause_effect.15.md) (`STH_cause_effect.15`)
- [Free from the loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.16.md) (`STH_cause_effect.16`)
- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md) (`STH_cause_effect.17`)

## Option 3 of 4: The tractor beam has never failed us.

Button text key: `STH_cause_effect.14.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.17](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md)

### Triggers events

- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md) (`STH_cause_effect.17`)

## Option 4 of 4: Full reverse has to be the answer.

Button text key: `STH_cause_effect.14.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.17](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md)

### Triggers events

- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md) (`STH_cause_effect.17`)

## Triggered By (1)

Events that fire this event:

- [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.12.md) (`STH_cause_effect.12`) - via option 1 "Run a Level 3 diagnostic."

## Triggers (3)

Events this event fires:

- [Back to the future](https://www.stnewhorizons.org/ai/events/STH_cause_effect.15.md) (`STH_cause_effect.15`) - from option 1, option 2
- [Free from the loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.16.md) (`STH_cause_effect.16`) - from option 1, option 2
- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md) (`STH_cause_effect.17`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`)
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`)
- depth 2: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md) (`STH_cause_effect.6`)
- depth 3: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.7.md) (`STH_cause_effect.7`)
- depth 4: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.8.md) (`STH_cause_effect.8`)
- depth 5: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.9.md) (`STH_cause_effect.9`)
- depth 6: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.10.md) (`STH_cause_effect.10`)
- depth 7: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md) (`STH_cause_effect.11`)
- depth 8: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.12.md) (`STH_cause_effect.12`)
- depth 9: [The law of three](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md) (`STH_cause_effect.14`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
