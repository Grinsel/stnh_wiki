# Leader Assimilated

- **Type:** Event
- **ID:** `STH_borg.6300`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6300](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Leader Assimilated (text key `STH_borg.6300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderAssimilation1` ([image](https://www.stnewhorizons.org/pictures/leaderAssimilation1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

During our assimilation of the \[From.GetName\], the Collective successfully abducted an individual from the enemy's primitive leadership hierarchy. This drone's mind possesses extensive data regarding its species' technology and battle strategies. We have assimilated this leader, now designated \[FromFrom.GetName\], to facilitate operations against the \[FromFromFrom.GetName\].

Assign leader directive.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Is an Assimilator empire
- FromFrom exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source (3rd level):**
  - Trigger event [STH_borg.6301](https://www.stnewhorizons.org/ai/events/STH_borg.6301.md)

## Options (3)

1. Welcome, Locutus.
2. Utilize \[FromFrom.GetHisHer\] knowledge and experience.
3. \[FromFrom.GetHeSheCap\] will make an excellent drone.

## Option 1 of 3: Welcome, Locutus.

Button text key: `STH_borg.6300.locutus`

**Tooltip:** *This leader will replace our current envoy as the new Locutus, enabling special operations against the \[FromFromFrom.GetName\].* (key `STH_borg.6300.locutus.tooltip`)

### Effects

- Gain 15 intel on The source (3rd level)
- ***Behind the scenes:***
  - **Pick a random spy network:**
    - **Where:**
      - **Target:**
        - Is the same as FromFromFrom
    - **Create espionage asset:**
      - Type: Locutus' Expertise
  - **Clone a leader:**
    - **Target:** fromfrom
    - Class: Envoy
    - **Effect:**
      - Set leader flag *"locutus"*
      - *@ROOT = true*
      - `FROMFROMFROM = true`
  - **The newly created leader:**
    - **The root scope -> The source (3rd level):**
      - Remember this as target *"locutus_origin"*
    - **Rename:**
      - Key: Locutus of Borg (\[event_target:locutus_origin.GetName\])
      - Variable String: \[Event Target:Locutus Origin.GetName\]
    - Remember this as target *"new_locutus"*
  - **Pick a random envoy:**
    - **Where:**
      - **Not:** Is the same as Target "new locutus"
      - **Any one of:**
        - Leader flag *"current_locutus"* is set
        - **The owner:**
          - **None of the following:**
            - **For any envoy where:**
              - Leader flag *"current_locutus"* is set
    - **Kill leader:**
      - Show Notification: **no**
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**
  - **Target "new locutus":**
    - Set leader flag *"current_locutus"*

### Flags set

`current_locutus`, `locutus`

## Option 2 of 3: Utilize \[FromFrom.GetHisHer\] knowledge and experience.

Button text key: `STH_borg.6300.keep`

**Tooltip:** *This leader will serve the Collective in \[FromFrom.GetHisHer\] current role as a \[FromFrom.GetTitle\].* (key `STH_borg.6300.keep.tooltip`)

### Effects

- Gain 30 intel on The source (3rd level)

## Option 3 of 3: \[FromFrom.GetHeSheCap\] will make an excellent drone.

Button text key: `STH_borg.6300.kill`

**Tooltip:** *This leader will be lost. \[FromFrom.GetHisHerCap\] identity will be absorbed into the wider Collective as a generic drone.* (key `STH_borg.6300.kill.tooltip`)

### Effects

- Large Fixed Influence Reward: **yes**
- Gain 60 intel on The source (3rd level)
- ***Behind the scenes:***
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**

## Triggers (1)

Events this event fires:

- [Leader Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6301.md) (`STH_borg.6301`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)
- depth 6: [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`)
- depth 7: [Cube Confrontation](https://www.stnewhorizons.org/ai/events/STH_borg_story.121.md) (`STH_borg_story.121`)
- depth 8: [Leader Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6301.md) (`STH_borg.6301`)
- depth 9: [Leader Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6300.md) (`STH_borg.6300`) <- **this event**

## Flags set by this event

`current_locutus`, `locutus`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
