# Troublesome Tribbles

- **Type:** Event
- **ID:** `STH_tribbles.2`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.2](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** Troublesome Tribbles (text key `STH_tribbles.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_tribbleExperiment` ([image](https://www.stnewhorizons.org/pictures/tribbleExperiment.webp))
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Description

\[Root.GetLeaderTitle\] \[Root.GetLeaderName\], we have had word from our colony on \[tribble_invasion_planet.GetName\] it appears the local Tribble population has begun breeding uncontrollable and has started destroying our harvests. It is predicted that if they continue to breed at this rate they will do significant damage to our food reserves on the planet. They may be cute and fluffy, but they most be stopped!

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set
  - Country flag *"tribble_hunt_started"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"tribble_hunt_started"* (3600 days)
- Set global flag *"tribbles_tribbles"* (400 days)
- **Pick a random owned planet:**
  - **Where:**
    - **Any one of:**
      - Has active modifier **Class M (Prairie)**
      - Has active modifier **Class M (Tropical)**
      - Has active modifier **Class Q (Variable)**
      - Has active modifier **Class M (Steppe)**
      - Has active modifier **Class M (Subtropical)**
      - Has active modifier **Class M (Oasis)**
      - Has active modifier **Class M (Savannah)**
      - Has active modifier **Class M (Mediterranean)**
    - Is not the capital
  - **The planet:**
    - Set Carrier Flag: Tribble Invasion
  - Apply modifier **"Wild Tribbles Detected"** for 2500 days
  - Remember this as target *"tribble_invasion_planet"*

## Options (2)

1. Send in a team.
2. A Tribble never harmed anyone.

## Option 1 of 2: Send in a team.

Button text key: `STH_tribbles.2.a`

### Effects

- Small Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Tribble Clean up Operation
  - Location: Event Target:Tribble Invasion Planet
- **Enable special project:**
  - Name: Tribble Clean up Operation
  - Location: Event Target:Tribble Invasion Planet

## Option 2 of 2: A Tribble never harmed anyone.

Button text key: `STH_tribbles.2.b`

### Effects

- Gain Influence +50, Unity +10
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Tribble Invasion
  - **The planet:**
    - Remove planet flag *"tribble_invasion"*
  - ***Behind the scenes:***
    - **Randomly choose one of:**
      - **50:**
      - **50:**
        - **The planet:**
          - **Carrier Event:**
            - Id: STH Tribbles.6
            - `days = 100`
            - +60

## Triggered By (1)

Events that fire this event:

- [`STH_tribbles.1`](https://www.stnewhorizons.org/ai/events/STH_tribbles.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_tribbles.1`](https://www.stnewhorizons.org/ai/events/STH_tribbles.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tribbles.1`](https://www.stnewhorizons.org/ai/events/STH_tribbles.1.md)
- depth 1: [Troublesome Tribbles](https://www.stnewhorizons.org/ai/events/STH_tribbles.2.md) (`STH_tribbles.2`) <- **this event**

## Flags set by this event

`tribble_hunt_started`, `tribbles_tribbles`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
