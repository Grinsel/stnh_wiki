# The Borg Reclamation Project

- **Type:** Event
- **ID:** `STH_agency.114`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.114](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.114)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** The Borg Reclamation Project (text key `STH_agency.114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_agency_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

There are a number of experts currently available for a temporary assignment to your science division, Scientists \[brp_hireLeader1.GetName\] and \[brp_hireLeader2.GetName\] are available to report to your science department with immediate effect.

**Condition** (this text is used if):

- Target "brp hireLeader1" exists
- Target "brp hireLeader2" exists

## Description variant 2 of 3

Scientist \[hireLeader1.GetName\] has expressed an interest in spending a secondment within your science division, should I put the request in?

**Condition** (this text is used if):

- Target "brp hireLeader1" exists
- **Not:** Target "brp hireLeader2" exists

## Description variant 3 of 3

Unfortunately all our scientists are busy working on critical projects within the Artifact and cannot be disturbed right now.

**Condition** (this text is used if):

- **None of these:**
  - Target "brp hireLeader1" exists
  - Target "brp hireLeader2" exists

## Trigger Conditions

The event can only fire if:

- Target "borg reclamation project" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"talkingToBRP"*
- **Target "borg reclamation project":**
  - **Pick a random owned leader:**
    - **Where:**
      - **Not:** Leader flag *"BRP_Loaned_From:@Root"* is set
    - Remember this as target *"brp_hireLeader1"*
  - **If the following is true:**
    - Target "brp hireLeader1" exists
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Is Medical Leader: **yes**
        - **Not:** Leader flag *"BRP_Loaned_From:@Root"* is set
        - **None of these:**
          - Is the same as Target "brp hireLeader1"
      - Remember this as target *"brp_hireLeader2"*

## Options (3)

1. Request \[brp_hireLeader1.GetName\].
2. Request \[brp_hireLeader2.GetName\].
3. Back.

## Option 1 of 3: Request \[brp_hireLeader1.GetName\].

Button text key: `STH_agency.114.a`

**Tooltip:** *Scientist \[brp_hireLeader1.GetName\] is now on secondment to \[Root.GetName\] as part of the B.R.P.* (key `STH_agency.114.a.tooltip`)

### Shows if

The option is only shown if:

- Target "brp hireLeader1" exists
- Has Influence: Amount: at least 100

### Effects

- **Response text:** \[brp_hireLeader1.GetName\] will report for duty shortly.
- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Clone a leader:**
    - Class: Scientist
    - **Target:** event_target:brp_hireLeader1
    - **Effect:**
      - **Target "brp hireLeader1":**
        - **Kill leader:**
          - Show Notification: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- **More likely (x10)** if Target "brp hireLeader1" exists

## Option 2 of 3: Request \[brp_hireLeader2.GetName\].

Button text key: `STH_agency.114.b`

**Tooltip:** *Scientist \[brp_hireLeader2.GetName\] is now on secondment to \[Root.GetName\] as part of the B.R.P.* (key `STH_agency.114.b.tooltip`)

### Shows if

The option is only shown if:

- Target "brp hireLeader2" exists
- Has Influence: Amount: at least 100

### Effects

- **Response text:** \[brp_hireLeader2.GetName\] will report for duty shortly.
- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Clone a leader:**
    - Class: Scientist
    - **Target:** event_target:brp_hireLeader2
    - **Effect:**
      - **Target "brp hireLeader2":**
        - **Kill leader:**
          - Show Notification: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 3 of 3: Back.

Button text key: `STH_agency.60.z`

### Effects

- ***Behind the scenes:***
  - Remove country flag *"talkingToBRP"*
  - Trigger event [STH_agency.112](https://www.stnewhorizons.org/ai/events/STH_agency.112.md)

### Triggers events

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`)

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"talkingToBRP"*

## Triggered By (1)

Events that fire this event:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`) - via option 4 "Request a scientist to work with us."

## Triggers (1)

Events this event fires:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`) - from option 3

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`)
- depth 4: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) (`STH_agency.101`)
- depth 5: [`STH_agency.110`](https://www.stnewhorizons.org/ai/events/STH_agency.110.md)
- depth 6: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`)
- depth 7: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.114.md) (`STH_agency.114`) <- **this event**

## Flags set by this event

`talkingToBRP`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
