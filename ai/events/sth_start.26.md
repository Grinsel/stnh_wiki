# sth_start.26

- **Type:** Event
- **ID:** `sth_start.26`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.26](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text** OR Country type is **Borg Collective** OR Is Medium Country: OR Is Minor Country: OR Country flag *"stnh_sleeping_giant"* is set
- Is Tng Era: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "\[THIS.GetName\] sth_start.26 - Starting Fleets Assigned"*
- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this as target *"capital_loc"*
- Trigger event [STH_fix.201](https://www.stnewhorizons.org/ai/events/STH_fix.201.md) after 30 days (random delay up to 10 days)
- **Every Owned Ship:**
  - **Where:**
    - Ship class is **Military Ship** OR Ship size is **Civilian Transporter**
  - **The fleet:**
    - **Delete Fleet:**
      - **Target:** this
      - Kill leader: no
      - Destroy Template: **yes**
- **If the following is true:**
  - Country flag *"stnh_sleeping_giant"* is set
- **Then do:**
  - **The capital planet:**
    - Create Fallen Empire Starting Navy: **yes**
    - **Create Military Fleet:**
      - Owner: Root
      - +1 Scaled Size
      - **Effect:**
        - Set Location: Event Target:Capital Loc
- **If the following is true:**
  - Is Top Tier Country: **yes**
  - **Not:** Country flag *"stnh_sleeping_giant"* is set
- **Then do:**
  - **Target "capital loc":**
    - **If the following is true:**
      - **The owner:**
        - Starfleet Graphical Culture: **yes**
        - Is player-controlled
    - **Then do:**
      - *Log: "Russ test"*
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Repeat while:**
            - `count = 4`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Frigate
              - Graphical Culture: Root
              - Prefix: **yes**
      - **If the following is true:**
        - **The owner:**
          - Country flag *"terran_empire"* is set
      - **Then do:**
        - **The owner:**
          - **For every owned planet:**
            - **Where:**
              - Is not the capital
            - **The star system:**
              - Remember this as target *"system"*
            - **Create a new fleet:**
              - **Effect:**
                - Transfer ownership to: The root scope
                - Set Location: Event Target:Capital Loc
                - **Repeat while:**
                  - `count = 2`
                  - **Create a new ship:**
                    - Name:
                    - Random Existing Design: Frigate
                    - Graphical Culture: Root
                    - Prefix: **yes**
    - **If the following is true:**
      - **The owner:**
        - Starfleet Graphical Culture: **yes**
        - Is AI-controlled
        - **Not:** Country flag *"TempTerranEmpire"* is set
    - **Then do:**
      - **The owner:**
        - **Create Ship Design:**
          - Design: Earth Emette
        - Add Ship Design: Last Created Design
        - **Create a new fleet:**
          - **Effect:**
            - Transfer ownership to: The root scope
            - Set Location: Event Target:Capital Loc
            - **Repeat while:**
              - `count = 3`
              - **Create a new ship:**
                - Name:
                - Random Existing Design: Frigate
                - Graphical Culture: Root
                - Prefix: **yes**
      - **If the following is true:**
        - **The owner:**
          - Country flag *"terran_empire"* is set
      - **Then do:**
        - **The owner:**
          - **For every owned planet:**
            - **Where:**
              - Is not the capital
            - **The star system:**
              - Remember this as target *"system"*
            - **Create a new fleet:**
              - **Effect:**
                - Transfer ownership to: The root scope
                - Set Location: Event Target:Capital Loc
                - **Repeat while:**
                  - `count = 2`
                  - **Create a new ship:**
                    - Name:
                    - Random Existing Design: Frigate
                    - Graphical Culture: Root
                    - Prefix: **yes**
    - **If the following is true:**
      - **The owner:**
        - Klingon Graphical Culture: **yes**
    - **Then do:**
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Repeat while:**
            - `count = 4`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Bird-of-Prey
              - Graphical Culture: Root
              - Prefix: **yes**
    - **If the following is true:**
      - **The owner:**
        - Romulan Graphical Culture: **yes**
    - **Then do:**
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Repeat while:**
            - `count = 4`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Bird-of-Prey
              - Graphical Culture: Root
              - Prefix: **yes**
    - **If the following is true:**
      - **The owner:**
        - Borg Graphical Culture: **yes**
    - **Then do:**
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Repeat while:**
            - `count = 4`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Probe
              - Graphical Culture: Root
      - **The newly created fleet:**
        - Set Fleet Bombardment Stance: Colony Harvest
    - **If the following is true:**
      - **The owner:**
        - Undine Graphical Culture: **yes**
    - **Then do:**
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Repeat while:**
            - `count = 4`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Bio-Scout
              - Graphical Culture: Root
    - **If the following is true:**
      - **The owner:**
        - Unique Ships Graphical Culture: **no**
    - **Then do:**
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Repeat while:**
            - `count = 4`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Patrol Frigate
              - Graphical Culture: Root
- **If the following is true:**
  - Is Significant Country: **yes**
  - **Not:** Country flag *"stnh_sleeping_giant"* is set
- **Then do:**
  - **Target "capital loc":**
    - **If the following is true:**
      - **The owner:**
        - Unique Ships Graphical Culture: **no**
    - **Then do:**
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Repeat while:**
            - `count = 3`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Patrol Frigate
              - Graphical Culture: Root
              - Prefix: **yes**
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Create a new ship:**
            - Name:
            - Random Existing Design: Science Ship
            - Graphical Culture: Root
            - Prefix: **yes**
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Create a new ship:**
            - Name:
            - Random Existing Design: Science Ship
            - Graphical Culture: Root
            - Prefix: **yes**
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Create a new ship:**
            - Name:
            - Random Existing Design: Construction Ship
            - Graphical Culture: Root
            - Prefix: **yes**
- **If the following is true:**
  - Is Medium Country: **yes**
  - **Not:** Country flag *"stnh_sleeping_giant"* is set
- **Then do:**
  - **Target "capital loc":**
    - **If the following is true:**
      - **The owner:**
        - Unique Ships Graphical Culture: **no**
    - **Then do:**
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Repeat while:**
            - `count = 2`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Patrol Frigate
              - Graphical Culture: Root
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Create a new ship:**
            - Name:
            - Random Existing Design: Science Ship
            - Graphical Culture: Root
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Create a new ship:**
            - Name:
            - Random Existing Design: Construction Ship
            - Graphical Culture: Root
- **If the following is true:**
  - Is Minor Country: **yes**
  - **Not:** Country flag *"stnh_sleeping_giant"* is set
- **Then do:**
  - **Target "capital loc":**
    - **If the following is true:**
      - **The owner:**
        - Unique Ships Graphical Culture: **no**
    - **Then do:**
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The root scope
          - Set Location: Event Target:Capital Loc
          - **Repeat while:**
            - `count = 1`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Patrol Frigate
              - Graphical Culture: Root
              - Prefix: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_onaction.7058`](https://www.stnewhorizons.org/ai/events/STH_onaction.7058.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_fix.201`](https://www.stnewhorizons.org/ai/events/STH_fix.201.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_onaction.7058`](https://www.stnewhorizons.org/ai/events/STH_onaction.7058.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_onaction.7058`](https://www.stnewhorizons.org/ai/events/STH_onaction.7058.md)
- depth 1: [`sth_start.26`](https://www.stnewhorizons.org/ai/events/sth_start.26.md) <- **this event**
- depth 2: [`STH_fix.201`](https://www.stnewhorizons.org/ai/events/STH_fix.201.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
