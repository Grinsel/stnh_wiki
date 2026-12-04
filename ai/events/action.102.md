# action.102

- **Type:** Event
- **ID:** `action.102`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.102](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - **Any System Ambient Object:**
    - Is the same as Target "galactic market station"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any one of:**
    - **Not:** The source's source exists
    - **All of:**
      - The source's source exists
      - **The source's source:**
        - Is homicidal
- **Then do:**
  - **Target "galactic market station":**
    - Destroy Ambient Object: This
  - Clear Global Event Target: Galactic Market Station
  - Clear Global Event Target: Market Founder Planet
  - Remove modifier **"Market Nexus"**
  - **Random Playable Country:**
    - **Where:**
      - Is not homicidal
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 999`
        - Has communications with The root scope
        - Country flag *"market_nomination_eligible"* is set
    - **The capital planet:**
      - **Create Ambient Object:**
        - Type: Galactic Market Station
        - Location: This
      - Remember this globally as target *"market_founder_planet"*
      - **Last Created Ambient Object:**
        - Remember this globally as target *"galactic_market_station"*
        - Set Ambient Object Flag: Galactic Market Station Flag
        - **Set Location:**
          - **Target:** event_target:market_founder_planet.solar_system.star
          - Angle:
          - +40 Distance
    - Apply modifier **"Market Nexus"** for -1 days
    - Set Market Leader: **yes**
    - Trigger event [action.103](https://www.stnewhorizons.org/ai/events/action.103.md)
  - **Create Message:**
    - Type: MESSAGE TYPE LOST MARKET STATION
    - Localization: We have lost control of the Galactic Market Station in the System system!
    - `days = 30`
    - **Target:** root.from
    - **Variable:**
      - Type: Name
      - Localization: System
      - Scope: Root.From
- **Otherwise, if:**
  - The source's source exists
  - **The source's source:**
    - Is a normal country
    - **Not:** Country flag *"has_market_access"* is set
- **Then do:**
  - **The source's source:**
    - Set country flag *"has_market_access"*
    - Enable Galactic Market: **yes**
    - Apply modifier **"Market Nexus"** for -1 days
    - Set Market Leader: **yes**
  - Remove modifier **"Market Nexus"**
  - **Create Message:**
    - Type: MESSAGE TYPE LOST MARKET STATION
    - Localization: We have lost control of the Galactic Market Station in the System system!
    - `days = 30`
    - **Target:** root.from
    - **Variable:**
      - Type: Name
      - Localization: System
      - Scope: Root.From
- **Otherwise:**
  - Remove modifier **"Market Nexus"**
  - **The source's source:**
    - Apply modifier **"Market Nexus"** for -1 days
    - Set Market Leader: **yes**
  - **Create Message:**
    - Type: MESSAGE TYPE LOST MARKET STATION
    - Localization: We have lost control of the Galactic Market Station in the System system!
    - `days = 30`
    - **Target:** root.from
    - **Variable:**
      - Type: Name
      - Localization: System
      - Scope: Root.From

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_system_lost`

## Triggers (1)

Events this event fires:

- [Galactic Market: Station Moved](https://www.stnewhorizons.org/ai/events/action.103.md) (`action.103`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`action.102`](https://www.stnewhorizons.org/ai/events/action.102.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`action.102`](https://www.stnewhorizons.org/ai/events/action.102.md) <- **this event**
- depth 1: [Galactic Market: Station Moved](https://www.stnewhorizons.org/ai/events/action.103.md) (`action.103`)

## Flags set by this event

`galactic_market_station_flag`, `has_market_access`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
