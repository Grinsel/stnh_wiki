# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.400`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.400](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.400)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.400.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:distressLocation`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

Arriving at the source of the distress call near \[From.GetName\], the \[Root.GetFleetName\] has come across a \[freighterOwner.GetSpeciesName\] freighter.

Answering the hail, the \[freighterOwner.GetCaptainTitle\] of the freighter appears disheveled and injured.

'Thank you for answering our distress call, \[Root.Owner.GetCaptainTitle\]. We're carrying deuterium from \[freighterOrigin.GetName\] and it looks to have been contaminated with unstable hydrogen-10. It exploded and destroyed our secondary cargo bay and damaged our engines.'

An engineering team dispatched to the vessel is quickly able to repair the freighter's engines.

Before leaving the freighter \[freighterOwner.GetCaptainTitle\] offers the contents of the damaged cargo bay as thanks for being rescued. While civilian refineries would find it difficult to process the remaining deuterium, the \[Root.Owner.GetName\] itself has a number of facilities that could handle it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Random Relation:**
    - **Where:**
      - **None of these:**
        - Is at war with ROOT -> Owner
        - Has Closed Borders: ROOT.Owner
      - Is a normal country
      - Has Normal Events: **yes**
    - Remember this as target *"freighterOwner"*
    - **Pick a random owned planet:**
      - **Where:**
        - Is a colony
      - Remember this as target *"freighterOrigin"*

## Options (2)

1. The \[freighterOwner.GetName\] is grateful.
2. No reward is necessary.

## Option 1 of 2: The \[freighterOwner.GetName\] is grateful.

Button text key: `STH_distress_call_event.400.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 6`
    - `min = 100`
    - `max = 1000`
- **Target "freighterOwner":**
  - Apply opinion modifier *"opinion_assisted_freighter"* towards The root scope -> The owner

## Option 2 of 2: No reward is necessary.

Button text key: `STH_distress_call_event.400.b`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 6`
    - `min = 100`
    - `max = 500`
- **Target "freighterOwner":**
  - Apply opinion modifier *"opinion_assisted_freighter"* towards The root scope -> The owner

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
