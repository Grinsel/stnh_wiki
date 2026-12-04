# Death of \[From.GetName\]

- **Type:** Event
- **ID:** `STH_onaction.900`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.900](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.900)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** Death of \[From.GetName\] (text key `STH_onaction.900.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderDeathKlingon` ([image](https://www.stnewhorizons.org/pictures/leaderDeathKlingon.webp))
- **Source file:** `STH_onaction_events.txt`

## Description

The recent death of the noted leader \[leaderTarget.GetName\] has been felt across the \[Root.GetName\].

Many in the \[Root.GetSpeciesAdj\] community feel that \[leaderTarget.GetName\]'s accomplishments were so great that renaming a starship in memory is an appropriate sign of respect.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Has Active Tradition: Force of Character
- Is a normal country
- Is not an Assimilator
- Is Changeling Empire: **no**
- Is Undine Empire: **no**
- FROM exists
- **FROM:**
  - Has Base Skill: more than 4
  - **None of these:**
    - Leader flag *"silentDeath"* is set
    - Leader flag *"career_decision_complete"* is set
    - Leader flag *"considering_retirement"* is set
    - Leader flag *"trill_host_joined"* is set
    - Has trait **Trill Symbiont**
- **For any owned ship where:**
  - Ship class is **Military Ship**
  - **Not:** Ship flag *"renamedInHonour"* is set
  - **The fleet:**
    - Is Alliance Fleet: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Clone a leader:**
  - **Target:** FROM
  - +1 Skill
  - **Effect:**
    - Remember this as target *"leaderTarget"*
    - Recruitable: **no**
- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
    - **None of these:**
      - Ship flag *"renamedInHonour"* is set
      - Ship flag *"hero_ship"* is set
    - **The fleet:**
      - Is Alliance Fleet: **no**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 0`
      - Ship flag *"hero_ship"* is set
    - **Modifier:**
      - `add = 0`
      - Ship flag *"legend_ship"* is set
    - **Modifier:**
      - `add = 100`
      - Is Small Ship Size: **yes**
    - **Modifier:**
      - `add = 1000`
      - Is Medium Ship Size: **yes**
    - **Modifier:**
      - `add = 10000`
      - Is Large Ship Size: **yes**
  - Remember this as target *"shipCandidate1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
    - **None of these:**
      - Ship flag *"renamedInHonour"* is set
      - Ship flag *"hero_ship"* is set
      - Is the same as Target "shipCandidate1"
    - **The fleet:**
      - Is Alliance Fleet: **no**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 0`
      - Ship flag *"hero_ship"* is set
    - **Modifier:**
      - `add = 0`
      - Ship flag *"legend_ship"* is set
    - **Modifier:**
      - `add = 100`
      - Is Small Ship Size: **yes**
    - **Modifier:**
      - `add = 1000`
      - Is Medium Ship Size: **yes**
    - **Modifier:**
      - `add = 10000`
      - Is Large Ship Size: **yes**
  - Remember this as target *"shipCandidate2"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
    - **None of these:**
      - Ship flag *"renamedInHonour"* is set
      - Ship flag *"hero_ship"* is set
      - Is the same as Target "shipCandidate1"
      - Is the same as Target "shipCandidate2"
    - **The fleet:**
      - Is Alliance Fleet: **no**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 0`
      - Ship flag *"hero_ship"* is set
    - **Modifier:**
      - `add = 0`
      - Ship flag *"legend_ship"* is set
    - **Modifier:**
      - `add = 100`
      - Is Small Ship Size: **yes**
    - **Modifier:**
      - `add = 1000`
      - Is Medium Ship Size: **yes**
    - **Modifier:**
      - `add = 10000`
      - Is Large Ship Size: **yes**
  - Remember this as target *"shipCandidate3"*

## Options (4)

1. Re-register the \[shipCandidate1.GetName\] in \[leaderTarget.GetName\]'s memory.
2. Re-register the \[shipCandidate2.GetName\] in \[leaderTarget.GetName\]'s memory.
3. Re-register the \[shipCandidate3.GetName\] in \[leaderTarget.GetName\]'s memory.
4. There are other ways to honour \[leaderTarget.GetName\].

## Option 1 of 4: Re-register the \[shipCandidate1.GetName\] in \[leaderTarget.GetName\]'s memory.

Button text key: `STH_onaction.900.a`

### Requires

The option can only be picked if:

- Target "shipCandidate1" exists

### Shows if

The option is only shown if:

- Target "shipCandidate1" exists

### Effects

- ***Behind the scenes:***
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Construction Ship
        - **Effect:**
          - **Rename:**
            - Key: \[This.GetName\]\[leaderTarget.GetName\]
            - Variable String: \[This.GetName\]
            - Variable String: \[LeaderTarget.GetName\]
          - Remember this as target *"shipTarget"*
      - Set Location: Root.Capital Scope
  - **Target "shipCandidate1":**
    - Set ship flag *"renamedInHonour"*
    - Rename to **"Event Target:ShipTarget"**
    - Apply modifier **"Dedicated Named Vessel"** for -1 days
    - **Target "shipTarget":**
      - Delete Ship: This

### Flags set

`renamedInHonour`

## Option 2 of 4: Re-register the \[shipCandidate2.GetName\] in \[leaderTarget.GetName\]'s memory.

Button text key: `STH_onaction.900.b`

### Requires

The option can only be picked if:

- Target "shipCandidate2" exists

### Shows if

The option is only shown if:

- Target "shipCandidate2" exists

### Effects

- ***Behind the scenes:***
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Construction Ship
        - **Effect:**
          - **Rename:**
            - Key: \[This.GetName\]\[leaderTarget.GetName\]
            - Variable String: \[This.GetName\]
            - Variable String: \[LeaderTarget.GetName\]
          - Remember this as target *"shipTarget"*
      - Set Location: Root.Capital Scope
  - **Target "shipCandidate2":**
    - Set ship flag *"renamedInHonour"*
    - Rename to **"Event Target:ShipTarget"**
    - Apply modifier **"Dedicated Named Vessel"** for -1 days
    - **Target "shipTarget":**
      - Delete Ship: This

### Flags set

`renamedInHonour`

## Option 3 of 4: Re-register the \[shipCandidate3.GetName\] in \[leaderTarget.GetName\]'s memory.

Button text key: `STH_onaction.900.c`

### Requires

The option can only be picked if:

- Target "shipCandidate3" exists

### Shows if

The option is only shown if:

- Target "shipCandidate3" exists

### Effects

- ***Behind the scenes:***
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Construction Ship
        - **Effect:**
          - **Rename:**
            - Key: \[This.GetName\]\[leaderTarget.GetName\]
            - Variable String: \[This.GetName\]
            - Variable String: \[LeaderTarget.GetName\]
          - Remember this as target *"shipTarget"*
      - Set Location: Root.Capital Scope
  - **Target "shipCandidate3":**
    - Set ship flag *"renamedInHonour"*
    - Rename to **"Event Target:ShipTarget"**
    - Apply modifier **"Dedicated Named Vessel"** for -1 days
    - **Target "shipTarget":**
      - Delete Ship: This

### Flags set

`renamedInHonour`

## Option 4 of 4: There are other ways to honour \[leaderTarget.GetName\].

Button text key: `STH_onaction.900.z`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "leaderTarget":**
    - **Kill leader:**
      - Show Notification: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Flags set by this event

`renamedInHonour`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
