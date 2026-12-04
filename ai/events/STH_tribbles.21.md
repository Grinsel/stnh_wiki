# The Great Tribble Hunt

- **Type:** Event
- **ID:** `STH_tribbles.21`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.21](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** The Great Tribble Hunt (text key `STH_tribbles.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_tribbleExperiment` ([image](https://www.stnewhorizons.org/pictures/tribbleExperiment.webp))
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Description

\[Root.GetName\]! One of our colonies on \[tribble_crisis_planet.GetName\] presents us with a glorious opertunity, the cursed Tribble patak have been sighted in the fields nearly the colony. We should organise a grand Tribble Hunt to round up and destroy every one of these beasts.

Great songs will be song of our victories here.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"tribble_cleanse_started"* (4000 days)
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
    - Set Carrier Flag: Tribble Crisis
  - Apply modifier **"Wild Tribbles Detected"** for 2500 days
  - Remember this as target *"tribble_crisis_planet"*

## Options (2)

1. Launch the Tribble hunt.
2. Bomb them from orbit.

## Option 1 of 2: Launch the Tribble hunt.

Button text key: `STH_tribbles.21.a`

### Effects

- Medium Fixed Influence Reward: **yes**
- **Enable special project:**
  - Name: The Great Tribble Hunt
  - Location: Event Target:Tribble Crisis Planet
- **Enable special project:**
  - Name: The Great Tribble Hunt
  - Location: Event Target:Tribble Crisis Planet

## Option 2 of 2: Bomb them from orbit.

Button text key: `STH_tribbles.21.b`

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
      - **70:**
        - **The planet:**
          - **Carrier Event:**
            - Id: STH Tribbles.23
            - `days = 2`
      - **30:**
        - **The planet:**
          - **Carrier Event:**
            - Id: STH Tribbles.22
            - `days = 2`

## Triggered By (1)

Events that fire this event:

- [`STH_tribbles.20`](https://www.stnewhorizons.org/ai/events/STH_tribbles.20.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_tribbles.20`](https://www.stnewhorizons.org/ai/events/STH_tribbles.20.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tribbles.20`](https://www.stnewhorizons.org/ai/events/STH_tribbles.20.md)
- depth 1: [The Great Tribble Hunt](https://www.stnewhorizons.org/ai/events/STH_tribbles.21.md) (`STH_tribbles.21`) <- **this event**

## Flags set by this event

`tribble_cleanse_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
