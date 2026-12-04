# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.2001`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2001](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2001)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.2001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_romulanScoutShip` ([image](https://www.stnewhorizons.org/pictures/romulanScoutShip.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

Stabilising the micro-wormhole with a polarised verteron beam, the interference has been reduced to the point that two way communications are possible.

The distress call itself contains very little information beyond a request for confirmation of the location of the wormhole exit point, and that the vessel on the other side is stranded in the Delta Quadrant.

Suspicions on the \[Root.GetFleetName\] run high with few believing a wormhole of this size could be capable of bridging the 70,000 or so light years to the Delta Quadrant. \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] ponders whether to respond to the vessel, or dismiss the claims as an elaborate hoax by a more local power.

## Options (2)

1. Attempt to make contact.
2. Passively study the signal source.

## Option 1 of 2: Attempt to make contact.

Button text key: `STH_distress_call_event.2001.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **The owner:**
        - Set country flag *"eyeOfTheNeedle_Voyager"*
    - **10:**
      - **The owner:**
        - Set country flag *"eyeOfTheNeedle_Equinox"*
    - **10:**
      - **The owner:**
        - Set country flag *"eyeOfTheNeedle_ValJean"*
    - **10:**
      - **The owner:**
        - Set country flag *"eyeOfTheNeedle_Vetar"*
  - **Randomly choose one of:**
    - **75:**
      - **Modifier:**
        - `add = 25`
        - The leader exists
        - **The leader:**
          - Has Base Skill: at least 2
      - **Modifier:**
        - `add = 25`
        - The leader exists
        - **The leader:**
          - Has Base Skill: at least 3
      - **Modifier:**
        - `add = 25`
        - The leader exists
        - **The leader:**
          - Has Base Skill: at least 4
      - **Modifier:**
        - `add = 25`
        - The leader exists
        - **The leader:**
          - Has Base Skill: at least 5
      - Trigger event [STH_distress_call_event.2010](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) after 3 days
    - **25:**
      - Trigger event [STH_distress_call_event.2005](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2005.md) after 3 days

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2005.md) (`STH_distress_call_event.2005`)
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) (`STH_distress_call_event.2010`)

### Flags set

`eyeOfTheNeedle_Equinox`, `eyeOfTheNeedle_ValJean`, `eyeOfTheNeedle_Vetar`, `eyeOfTheNeedle_Voyager`

## Option 2 of 2: Passively study the signal source.

Button text key: `STH_distress_call_event.2001.b`

### Effects

- Trigger event [STH_distress_call_event.2003](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2003.md) after 7 days

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2003.md) (`STH_distress_call_event.2003`)

## Triggers (3)

Events this event fires:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2003.md) (`STH_distress_call_event.2003`) - from option 2
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2005.md) (`STH_distress_call_event.2005`) - from option 1
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) (`STH_distress_call_event.2010`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`) <- **this event**
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2003.md) (`STH_distress_call_event.2003`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2005.md) (`STH_distress_call_event.2005`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) (`STH_distress_call_event.2010`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2011.md) (`STH_distress_call_event.2011`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2012.md) (`STH_distress_call_event.2012`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2013.md) (`STH_distress_call_event.2013`)
- depth 3: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2015.md) (`STH_distress_call_event.2015`)
- depth 3: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2020.md) (`STH_distress_call_event.2020`)
- depth 3: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2025.md) (`STH_distress_call_event.2025`)
- depth 3: [Eye of the Needle](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2030.md) (`STH_distress_call_event.2030`)
- depth 4: [Eye of the Needle](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2040.md) (`STH_distress_call_event.2040`)
- depth 4: [Eye of the Needle](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2035.md) (`STH_distress_call_event.2035`)

## Flags set by this event

`eyeOfTheNeedle_Equinox`, `eyeOfTheNeedle_ValJean`, `eyeOfTheNeedle_Vetar`, `eyeOfTheNeedle_Voyager`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
