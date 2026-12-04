# Nebula Investigation

- **Type:** Event
- **ID:** `STH_investigations.2`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.2](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_investigations` (faction: generic, category: misc, 15 events)
- **Title:** Nebula Investigation (text key `STH_investigations.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nebula1` ([image](https://www.stnewhorizons.org/pictures/nebula1.webp))
- **Source file:** `STH_investigation_events.txt`

## Description

The \[Root.GetName\] Science Directorate has commissioned a new research mission to \[investigation_target_nebula.GetName\] which lies within a Nebula that has been marked as having some scientific interest.

We have been requested to dispatch a ship and crew to investigate and chart the nebula and catalogue the findings.

## Trigger Conditions

The event can only fire if:

- **For any system within borders where:**
  - Is Inside Nebula: **yes**
  - Is Capital System: **no**
  - **Any System Planet:**
    - Is not a colony

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random System Within Border:**
  - **Where:**
    - space_owner exists
    - Is Inside Nebula: **yes**
    - Is Capital System: **no**
    - **Any System Planet:**
      - Is not a colony
  - **Random System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Remember this as target *"investigation_target_nebula"*

## Options (2)

1. Dispatch a Starship.
2. Dispatch a Science Vessel.

## Option 1 of 2: Dispatch a Starship.

Button text key: `STH_investigations.2.a`

### Effects

- Set country flag *"investigation_target_nebula"* (2000 days)
- **Enable special project:**
  - Name: Nebula Investigation
  - Location: Event Target:Investigation Target Nebula

### Flags set

`investigation_target_nebula`

## Option 2 of 2: Dispatch a Science Vessel.

Button text key: `STH_investigations.2.b`

### Effects

- Set country flag *"investigation_target_nebula"* (2000 days)
- **Enable special project:**
  - Name: Nebula Investigation
  - Location: Event Target:Investigation Target Nebula

### Flags set

`investigation_target_nebula`

## Triggered By (1)

Events that fire this event:

- [`STH_investigations.1`](https://www.stnewhorizons.org/ai/events/STH_investigations.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_investigations.1`](https://www.stnewhorizons.org/ai/events/STH_investigations.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.1`](https://www.stnewhorizons.org/ai/events/STH_investigations.1.md)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.2.md) (`STH_investigations.2`) <- **this event**
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.8.md) (`STH_investigations.8`)

## Flags set by this event

`investigation_target_nebula`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
