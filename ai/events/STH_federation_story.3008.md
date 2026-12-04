# Docked with V'Ger

- **Type:** Event
- **ID:** `STH_federation_story.3008`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3008](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3008)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Docked with V'Ger (text key `STH_federation_story.3008.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vgerprobe4` ([image](https://www.stnewhorizons.org/pictures/vger_probe3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

As Captain \[vger_leader.GetName\] brings their ship closer to the V'Ger ship, the cloud formation around the vessel dissipates leaving behind a behemoth vessel brimming with power, enough to destroy Earth and all life on it.

The crew have identified a location to dock and a breathable atmosphere, a team could travel deeper into the ship.

**Condition** (this text is used if):

- Fleet flag *"vger_no_scientist"* is set

## Description variant 2 of 2

As Captain \[vger_leader.GetName\] brings their ship closer to the V'Ger ship, the cloud formation around the vessel dissipates leaving behind a behemoth vessel brimming with power, enough to destroy Earth and all life on it.

\[vger_scientist.GetName\] was able to run a detailed scan of the strange vessel and has located an entry point and beyond it a breathable atmosphere. The transporters are unable to function through V'Ger's hull, so it looks like a spacewalk is the only viable option if we are to open a dialogue with the probe.

**Condition** (this text is used if):

- **Not:** Fleet flag *"vger_no_scientist"* is set

## Options (2)

1. The risk is too great, open fire!
2. Time for a space walk.

## Option 1 of 2: The risk is too great, open fire!

Button text key: `STH_federation_story.3008.a`

### Effects

- Set Event Locked: **no**
- Set global flag *"vger_becomes_hostile"*
- **The owner:**
  - Set country flag *"vger_becomes_hostile"*
- **Target "vger probe country":**
  - **Set Faction Hostility:**
    - Become hostile towards yes
    - **Target:** event_target:vger_creator_country

### Flags set

`vger_becomes_hostile`

## Option 2 of 2: Time for a space walk.

Button text key: `STH_federation_story.3008.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - **Any one of:**
            - Is Hero: **yes**
            - Has Total Skill: at least 4
      - Trigger event [STH_federation_story.3010](https://www.stnewhorizons.org/ai/events/STH_federation_story.3010.md)
    - **25:**
      - **Modifier:**
        - `factor = 10`
        - Fleet flag *"vger_no_scientist"* is set
      - **The owner:**
        - Trigger event [STH_federation_story.3018](https://www.stnewhorizons.org/ai/events/STH_federation_story.3018.md)

### Triggers events

- [Into the belly of the beast](https://www.stnewhorizons.org/ai/events/STH_federation_story.3010.md) (`STH_federation_story.3010`)
- [V'Ger becomes hostile](https://www.stnewhorizons.org/ai/events/STH_federation_story.3018.md) (`STH_federation_story.3018`)

## Triggered By (1)

Events that fire this event:

- [We have rendezvoused with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3007.md) (`STH_federation_story.3007`) - via option 1 "\[vger_leader.GetName\] can handle this alone.", option 2 "Send \[society_scientist.GetName\].", option 3 "Send \[physics_scientist.GetName\].", option 4 "Send \[engineering_scientist.GetName\]."

## Triggers (2)

Events this event fires:

- [Into the belly of the beast](https://www.stnewhorizons.org/ai/events/STH_federation_story.3010.md) (`STH_federation_story.3010`) - from option 2
- [V'Ger becomes hostile](https://www.stnewhorizons.org/ai/events/STH_federation_story.3018.md) (`STH_federation_story.3018`) - from option 2

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md)
- depth 2: [Mysterious Vessel Detected](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) (`STH_federation_story.3001`)
- depth 3: [`STH_federation_story.3003`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md)
- depth 4: [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md)
- depth 5: [We have rendezvoused with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3007.md) (`STH_federation_story.3007`)
- depth 6: [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`) <- **this event**

## Flags set by this event

`vger_becomes_hostile`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
