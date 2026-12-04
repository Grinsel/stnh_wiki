# \[borg_target_invasion.GetName\] Defense Perimeter Breached

- **Type:** Event
- **ID:** `STH_borg_story.53`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.53](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** \[borg_target_invasion.GetName\] Defense Perimeter Breached (text key `STH_borg_story.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Assimilation Cube 100359 has arrived at \[borg_target_invasion_destination.solar_system.GetName\] and is now on final approach trajectory to \[borg_planet_target.GetName\]. Sensors indicate a high probability of elevated \[borg_target_invasion.owner_species.GetName\] resistance. These obstacles will be neutralized. \[borg_target_invasion.owner_species.GetName\] culture will adapt to service us.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set
- **Not:** Country flag *"borg_w365_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "assimilation cube country":**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"wolf359_locutus"* is set
      - Leader flag *"borg_counterpart"* is set
      - *@event_target = true*
      - `borg_target_invasion = true`
    - Remember this as target *"current_locutus"*
  - Set variable *"cube_power_level"* = 0
  - Establish Communications No Message: Event Target:Borg Target Invasion
- **Target "borg target invasion":**
  - Trigger event [STH_borg_story.57](https://www.stnewhorizons.org/ai/events/STH_borg_story.57.md) after 1 days
  - Set variable *"wolf359_level"* = trigger:fleet_power
  - **Depending on:**
    - Trigger: Is Difficulty
    - **0:**
      - **Multiply Variable:**
        - Which: Wolf359 Level
        - `value = 0.05`
    - **1:**
      - **Multiply Variable:**
        - Which: Wolf359 Level
        - `value = 0.1`
    - **2:**
      - **Multiply Variable:**
        - Which: Wolf359 Level
        - `value = 0.15`
    - **3:**
      - **Multiply Variable:**
        - Which: Wolf359 Level
        - `value = 0.2`
    - **4:**
      - **Multiply Variable:**
        - Which: Wolf359 Level
        - `value = 0.3`
    - **5:**
      - **Multiply Variable:**
        - Which: Wolf359 Level
        - `value = 0.4`
    - **6:**
      - **Multiply Variable:**
        - Which: Wolf359 Level
        - `value = 0.5`
- **Create a new fleet:**
  - **Settings:**
    - Spawn Debris: **no**
    - Is Boss: **yes**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
  - Name: Assimilation Cube
  - **Effect:**
    - **Create a new ship:**
      - Name: 100359
      - Design: Borg Assimilation Cube
      - Graphical Culture: Borg 01
      - Upgradable: **no**
    - **The newly created ship:**
      - Apply modifier **"Assimilation Cube"**
      - Apply modifier **"Borg Assimilation Cube Size"** for mult: value:borg_invasion_cube_power_mult
      - **If the following is true:**
        - **Target "borg target invasion":**
          - Country flag *"previous_borg_victim"* is set
      - **Then do:**
        - Apply modifier **"Assimilation Cube Power"**
      - Set ship flag *"borg_target_invasion_ship"*
    - **Set Location:**
      - **Target:** event_target:borg_target_invasion_destination
      - +100 Distance
      - +100 Angle
    - Set fleet flag *"borg_assimilation_fleet_1"*
    - Remember this globally as target *"borg_assimilation_fleet_1"*
    - Trigger event [STH_borg_story.115](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md)
    - Transfer ownership to: Target "assimilation cube country"
    - **If the following is true:**
      - Target "current locutus" exists
    - **Then do:**
      - Assign leader: Target "current locutus"

## Options (1)

1. We are the Borg.

## Option 1 of 1: We are the Borg.

Button text key: `STH_borg_story.53.a`

### Effects

- **Begin event chain:**
  - Event Chain: Borg Invasion Chain
  - **Target:** THIS
- Set country flag *"borg_w365_cooldown"* (360 days)
- **Create a point of interest:**
  - Id: Assimilate Planet Target
  - Name: Assimilate \[borg_target_invasion.owner_species.GetName\] Homeworld
  - Desc: The Assimilation Cube must reach the planet designated \[borg_planet_target.GetName\] to begin assimilation operations.
  - Event Chain: Borg Invasion Chain
  - Location: Event Target:Borg Planet Target

### Flags set

`borg_w365_cooldown`

## Triggered By (2)

Events that fire this event:

- [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`) - via its own effects (not a specific option)
- [`STH_fix.5`](https://www.stnewhorizons.org/ai/events/STH_fix.5.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Borg Cube on Direct Course for \[Root.capital_scope.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.57.md) (`STH_borg_story.57`) - from the event's own effects (not a specific option)
- [`STH_borg_story.115`](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)
- depth 6: [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`)
- depth 7: [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `borg_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_borgTMPEra`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (5):** [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`), [Planetary Assimilation Underway](https://www.stnewhorizons.org/ai/events/STH_borg_story.65.md) (`STH_borg_story.65`), [Assimilation of \[borg_planet_target.GetName\] Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.69.md) (`STH_borg_story.69`), [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.110.md) (`STH_borg_story.110`), [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.111.md) (`STH_borg_story.111`)

## Flags set by this event

`borg_assimilation_fleet_1`, `borg_target_invasion_ship`, `borg_w365_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
