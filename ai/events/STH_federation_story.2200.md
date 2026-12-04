# Unknown Probe

- **Type:** Event
- **ID:** `STH_federation_story.2200`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2200](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Unknown Probe (text key `STH_federation_story.2200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:whaleProbeSpawnPlanet`
- **Picture:** `sth_GFX_evt_whaleprobe1` ([image](https://www.stnewhorizons.org/pictures/whaleProbe1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Monitoring stations in the \[whaleProbeSpawnSystem.GetName\] system have detected the presence of an unidentified alien vessel in orbit of \[whaleProbeSpawnPlanet.GetName\]. The vessel, a cylinder of great length, has so far taken no threatening action, though a dampening field of great power appears to be in operation in its vicinity.

\[Root.GetName\] strategists urge the dispatch of a science vessel to the system.

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- Years passed: more than 120
- Are Story Events Allowed: **yes**
- Country flag *"united_federation_of_planets"* is set
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Sol Earth
- **None of these:**
  - Country flag *"whale_probe_crisis"* is set
  - Country flag *"wrath_of_khan_era_crisis_ongoing"* is set
- **Any System:**
  - **Any System Planet:**
    - The owner exists
    - **The owner:**
      - Is the same as The root scope
  - **Distance:**
    - Source: Root.Capital Scope.Solar System
    - Min Distance: at least 25
    - Max Distance: at most 500

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"wrath_of_khan_era_crisis"* = 1
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Sol Earth
    - Planet class is **Class M-O (Temperate)**
  - Remember this as target *"earth"*
- Set country flag *"whale_probe_crisis"*
- Set country flag *"wrath_of_khan_era_crisis_ongoing"* (2400 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set OR Is an Earth story empire
  - Remember this as target *"united_federation_of_planets"*
- **If the following is true:**
  - **Any System:**
    - **Any System Planet:**
      - The owner exists
      - **The owner:**
        - Is the same as The root scope
    - **Any System Planet:**
      - **Not:** The owner exists
      - Is Star: **no**
    - **Distance:**
      - Source: Root.Capital Scope.Solar System
      - Min Distance: at least 25
      - Max Distance: at most 500
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **None of the following:**
        - **Any System Planet:**
          - Is the capital world
      - **Any System Planet:**
        - The owner exists
        - **The owner:**
          - Is the same as The root scope
      - **Any System Planet:**
        - **Not:** The owner exists
      - **Distance:**
        - Source: Root.Capital Scope.Solar System
        - Min Distance: at least 25
        - Max Distance: at most 500
    - Remember this globally as target *"whaleProbeSpawnSystem"*
- **Otherwise, if:**
  - **Not:** Target "whaleProbeSpawnSystem" exists
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **None of the following:**
        - **Any System Planet:**
          - Is the capital world
      - **Distance:**
        - Source: Root.Capital Scope.Solar System
        - Min Distance: at least 25
        - Max Distance: at most 100
    - Remember this globally as target *"whaleProbeSpawnSystem"*
- **Otherwise, if:**
  - **Not:** Target "whaleProbeSpawnSystem" exists
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **None of the following:**
        - **Any System Planet:**
          - Is the capital world
    - Remember this globally as target *"whaleProbeSpawnSystem"*
- **Target "whaleProbeSpawnSystem":**
  - **Random System Planet:**
    - **Where:**
      - Is not a colony
      - Is Star: **no**
    - Remember this globally as target *"whaleProbeSpawnPlanet"*
    - Create Whale Probe Country: **yes**
    - **Target "whale probe country":**
      - **Create a new fleet:**
        - **Settings:**
          - Spawn Debris: **no**
          - Is Boss: **yes**
        - Name: Alien Vessel
        - **Effect:**
          - Transfer ownership to: Target "whale probe country"
          - **Create a new ship:**
            - Name:
            - Design: Whale Probe
          - Set Location: Event Target:WhaleProbeSpawnPlanet
      - **The newly created fleet:**
        - Set fleet flag *"whale_probe_fleet"*
        - Remember this globally as target *"whale_probe_fleet"*
        - Trigger event [STH_federation_story.2202](https://www.stnewhorizons.org/ai/events/STH_federation_story.2202.md) after 360 days
- **Target "whaleProbeSpawnSystem":**
  - **Random Fleet In System:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - Ship class is **Science Ship**
    - Remember this as target *"whaleProbeSpawnSystemScienceShip"*
- **For every country:**
  - **Where:**
    - **For any owned planet where:**
      - **Distance:**
        - Source: Event Target:WhaleProbeSpawnPlanet
        - Max Distance: at most 100
    - **Not:** Is the same as Root
  - Trigger event [STH_federation_story.2201](https://www.stnewhorizons.org/ai/events/STH_federation_story.2201.md)
- **Randomly choose one of:**
  - **75:**
    - Set variable *"original_series_era_crisis"* = 2
  - **25:**
    - Set variable *"original_series_era_crisis"* = 1

## Options (2)

1. Intriguing.
2. Alert the \[whaleProbeSpawnSystemScienceShip.GetName\], it's already in system.

## Option 1 of 2: Intriguing.

Button text key: `STH_federation_story.2200.a`

### Shows if

The option is only shown if:

- **Not:** Target "whaleProbeSpawnSystemScienceShip" exists

## Option 2 of 2: Alert the \[whaleProbeSpawnSystemScienceShip.GetName\], it's already in system.

Button text key: `STH_federation_story.2200.b`

### Shows if

The option is only shown if:

- Target "whaleProbeSpawnSystemScienceShip" exists

### Effects

- Trigger event [STH_federation_story.2204](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md)

### Triggers events

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md) (`STH_federation_story.2204`)

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2201.md) (`STH_federation_story.2201`) - from the event's own effects (not a specific option)
- [`STH_federation_story.2202`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2202.md) - from the event's own effects (not a specific option)
- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md) (`STH_federation_story.2204`) - from option 2

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md)
- depth 2: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`) <- **this event**

## Flags set by this event

`whale_probe_crisis`, `whale_probe_fleet`, `wrath_of_khan_era_crisis_ongoing`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
