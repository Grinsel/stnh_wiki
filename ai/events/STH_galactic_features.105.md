# The Swarm

- **Type:** Event
- **ID:** `STH_galactic_features.105`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.105](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** The Swarm (text key `STH_galactic_features.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_altamid_2` ([image](https://www.stnewhorizons.org/pictures/altamid2.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

On entering orbit of \[From.GetName\], the \[Root.GetName\] under Captain \[leader.GetName\] detects what appears to be a vessel of enormous size coming into view from the far side of the planet.

As the shape moves closer it is soon apparent that it is actually a comprised of hundreds of smaller vessels flying in close formation.

A signal is sent from the swarm, it is Captain \[altamidLeader.GetName\], thought lost with the starship Franklin decades ago. \[altamidLeader.GetHerHis\] features are twisted and speech slurred, as \[altamidLeader.GetSheHe\] shouts a threat to the \[Root.Owner.GetName\], vowing revenge on abandoning \[altamidLeader.GetHerHim\] and \[altamidLeader.GetHerHis\] crew on the planet Altamid below with a fleet of ancient drones found buried on the world.

**Condition** (this text is used if):

- The leader exists

## Description variant 2 of 2

On entering orbit of \[From.GetName\], the \[Root.GetName\] has detected what appears to be a vessel of enormous size coming into view from the far side of the planet.

As the shape moves closer it is soon apparent that it is actually a comprised of hundreds of smaller vessels flying in close formation.

A signal is sent from the swarm, it is Captain \[altamidLeader.GetName\], thought lost with the starship Franklin decades ago. \[altamidLeader.GetHerHis\] features are twisted and speech slurred, as \[altamidLeader.GetSheHe\] shouts a threat to the \[Root.Owner.GetName\], vowing revenge on abandoning \[altamidLeader.GetHerHim\] and \[altamidLeader.GetHerHis\] crew on the planet Altamid below with a fleet of ancient drones found buried on the world.

**Condition** (this text is used if):

- **Not:** The leader exists

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"sth_has_event_sth_galactic_features.105"* is set
- **The owner:**
  - Country flag *"altamidMessageReceived"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"sth_has_event_sth_galactic_features.105"*
- **If the following is true:**
  - The leader exists
- **Then do:**
  - Remember this as target *"leader"*
- **FROM:**
  - Rename to **"Altamid"**
- **The owner:**
  - Remove Point Of Interest: Altamid Planet 1
- **If the following is true:**
  - **Not:** Target "altamidCountry" exists
- **Then do:**
  - **Create a new species:**
    - Name: Unknown Alien
    - Class: Humanoid
    - Portrait:
    - Traits:
  - **Create a new country:**
    - Name: Unknown Alien
    - Type: Altamid
    - Species: Last Created Species
    - Name List: MAM2
    - Flag:
    - **Effect:**
      - Set country flag *"sth_event_country"*
  - **The newly created country:**
    - Remember this globally as target *"altamidCountry"*
- **Target "altamidCountry":**
  - **Create a new fleet:**
    - Name: Altamid Swarm
    - **Effect:**
      - Transfer ownership to: Target "altamidCountry"
      - **Repeat while:**
        - `count = 10`
        - **Create a new ship:**
          - Name: Altamid Swarm
          - Design: Altamid Swarm
      - **If the following is true:**
        - **The root scope:**
          - Fleet power: more than 30000
      - **Then do:**
        - **Repeat while:**
          - `count = 10`
          - **Create a new ship:**
            - Name: Altamid Swarm
            - Design: Altamid Swarm
      - **If the following is true:**
        - **The root scope:**
          - Fleet power: more than 60000
      - **Then do:**
        - **Repeat while:**
          - `count = 10`
          - **Create a new ship:**
            - Name: Altamid Swarm
            - Design: Altamid Swarm
      - **If the following is true:**
        - **The root scope:**
          - Fleet power: more than 90000
      - **Then do:**
        - **Repeat while:**
          - `count = 10`
          - **Create a new ship:**
            - Name: Altamid Swarm
            - Design: Altamid Swarm
      - Set Location: Event Target:Altamid Planet
      - Set fleet flag *"altamidFleet"*
      - Remember this globally as target *"altamidFleet"*
      - Set Leader: AltamidLeader
      - Trigger event [STH_galactic_features.106](https://www.stnewhorizons.org/ai/events/STH_galactic_features.106.md) after 15 days

## Options (1)

1. \[altamidLeader.GetName\] must be stopped...

## Option 1 of 1: \[altamidLeader.GetName\] must be stopped...

Button text key: `STH_galactic_features.105.a`

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_features.112`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.112.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_galactic_features.106`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.106.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_features.112`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.112.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.112`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.112.md)
- depth 1: [The Swarm](https://www.stnewhorizons.org/ai/events/STH_galactic_features.105.md) (`STH_galactic_features.105`) <- **this event**
- depth 2: [`STH_galactic_features.106`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.106.md)

## Flags set by this event

`altamidFleet`, `sth_event_country`, `sth_has_event_sth_galactic_features.105`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
