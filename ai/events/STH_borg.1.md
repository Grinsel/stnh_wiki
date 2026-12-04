# Contact established with \[FromFromFrom.GetName\]

- **Type:** Event
- **ID:** `STH_borg.1`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Contact established with \[FromFromFrom.GetName\] (text key `STH_borg.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderAssimilation1` ([image](https://www.stnewhorizons.org/pictures/leaderAssimilation1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

The \[FromFromFrom.Species.GetBorgSpecies\] vessel has been captured in \[From.GetBorgCoordinates\].

\[FromFromFrom.Species.GetBorgSpecies\] leader designated \[FromFrom.GetName\] possesses useful knowledge and experience. Assimilate.

## Trigger Conditions

The event can only fire if:

- Is an Assimilator empire
- FromFrom exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source's source:**
    - Has trait **Shapeshifter** OR Has trait **Shapeshifter**
    - Is owned by Target "the dominion"
- **Then do:**
  - **Target "the dominion":**
    - **Pick a random owned leader:**
      - **Where:**
        - **None of these:**
          - Has trait **Shapeshifter**
          - Has trait **Shapeshifter**
      - Set leader flag *"borg_counterpart"*
      - *@OWNER = true*
      - Unassign leader
      - Gain trait: **Assimilated**
      - Gain trait: **Species Counterpart**
      - Transfer ownership to: Target "borgCollective"
      - Remember this as target *"last_assimilated_leader"*
- **Otherwise:**
  - **The source's source:**
    - Set leader flag *"borg_counterpart"*
    - *@OWNER = true*
    - Unassign leader
    - Gain trait: **Assimilated**
    - Gain trait: **Species Counterpart**
    - Transfer ownership to: Target "borgCollective"
    - Remember this as target *"last_assimilated_leader"*

## Options (2)

1. Welcome, Locutus.
2. \[FromFrom.GetHeSheCap\] will make an excellent drone.

## Option 1 of 2: Welcome, Locutus.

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
    - +0 Set Cooldown

### Flags set

`current_locutus`, `locutus`

## Option 2 of 2: \[FromFrom.GetHeSheCap\] will make an excellent drone.

Button text key: `STH_borg.6300.kill`

**Tooltip:** *This leader will be lost. \[FromFrom.GetHisHerCap\] identity will be absorbed into the wider Collective as a generic drone.* (key `STH_borg.6300.kill.tooltip`)

### Effects

- Large Fixed Influence Reward: **yes**
- Gain 60 intel on The source (3rd level)
- ***Behind the scenes:***
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**

## Flags set by this event

`borg_counterpart`, `current_locutus`, `locutus`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
