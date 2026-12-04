# Mysterious Vessel Detected

- **Type:** Event
- **ID:** `STH_federation_story.3001`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3001](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Mysterious Vessel Detected (text key `STH_federation_story.3001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:vgerProbeSpawnPlanet`
- **Picture:** `sth_GFX_evt_vgerprobe2` ([image](https://www.stnewhorizons.org/pictures/vger_probe.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

\[root.GetLeaderName\] one of our long-range tracking stations has picked up a mysterious vessel during a routine scan of \[vgerProbeSpawnSystem.GetName\].

All indications suggest that it is on a direct course across \[root.GetName\] space to the Sol system and planet Earth.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Sol Earth
- **None of these:**
  - Country flag *"whale_probe_crisis"* is set
  - Country flag *"wrath_of_khan_era_crisis_ongoing"* is set
- Is Tng Era: **no**
- Years passed: more than 122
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

- Remember this globally as target *"vger_creator_country"*
- Set variable *"wrath_of_khan_era_crisis"* = 1
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Sol Earth
    - Planet class is **Class M-O (Temperate)**
  - Remember this as target *"earth"*
- Set country flag *"vger_probe_crisis"*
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
    - Remember this globally as target *"vgerProbeSpawnSystem"*
- **Otherwise, if:**
  - **Not:** Target "vgerProbeSpawnSystem" exists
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
    - Remember this globally as target *"vgerProbeSpawnSystem"*
- **Otherwise, if:**
  - **Not:** Target "vgerProbeSpawnSystem" exists
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **None of the following:**
        - **Any System Planet:**
          - Is the capital world
    - Remember this globally as target *"vgerProbeSpawnSystem"*
- **Target "vgerProbeSpawnSystem":**
  - **Random System Planet:**
    - **Where:**
      - Is not a colony
    - Remember this globally as target *"vgerProbeSpawnPlanet"*
    - Create Vger Probe Country: **yes**
    - **Target "vger probe country":**
      - **Create a new fleet:**
        - **Settings:**
          - Spawn Debris: **no**
          - Is Boss: **yes**
        - Name: V'Ger
        - **Effect:**
          - Transfer ownership to: Target "vger probe country"
          - **Create a new ship:**
            - Name: V'Ger
            - Design: V'Ger
            - **Effect:**
              - Set ship flag *"vger_probe_ship"*
          - Set Location: Event Target:VgerProbeSpawnPlanet
      - **The newly created fleet:**
        - Set fleet flag *"vger_probe_fleet"*
        - Remember this globally as target *"vger_probe_fleet"*
        - Trigger event [STH_federation_story.3003](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md) after 1 days
      - **Set Faction Hostility:**
        - Become hostile towards no
        - **Target:** event_target:vger_creator_country
- **For every country:**
  - **Where:**
    - **For any owned planet where:**
      - **Distance:**
        - Source: Event Target:VgerProbeSpawnPlanet
        - Max Distance: at most 100
    - **Not:** Is the same as Root
  - Trigger event [STH_federation_story.3002](https://www.stnewhorizons.org/ai/events/STH_federation_story.3002.md)
- **Randomly choose one of:**
  - **75:**
    - Set variable *"original_series_era_crisis"* = 2
  - **25:**
    - Set variable *"original_series_era_crisis"* = 1

## Options (2)

1. Let it come we have nothing to fear.
2. It must be stopped now.

## Option 1 of 2: Let it come we have nothing to fear.

Button text key: `STH_federation_story.3001.a`

## Option 2 of 2: It must be stopped now.

Button text key: `STH_federation_story.3001.b`

### Effects

- Set global flag *"vger_becomes_hostile"*
- Set country flag *"vger_becomes_hostile"*
- **Target "vger probe country":**
  - **Set Faction Hostility:**
    - Become hostile towards yes
    - **Target:** event_target:vger_creator_country

### Flags set

`vger_becomes_hostile`

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Strange Vessel approaching Human homeworld](https://www.stnewhorizons.org/ai/events/STH_federation_story.3002.md) (`STH_federation_story.3002`) - from the event's own effects (not a specific option)
- [`STH_federation_story.3003`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md)
- depth 2: [Mysterious Vessel Detected](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) (`STH_federation_story.3001`) <- **this event**

## Flags set by this event

`vger_becomes_hostile`, `vger_probe_crisis`, `vger_probe_fleet`, `vger_probe_ship`, `wrath_of_khan_era_crisis_ongoing`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
