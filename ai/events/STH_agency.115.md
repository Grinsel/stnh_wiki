# The Borg Reclamation Project

- **Type:** Event
- **ID:** `STH_agency.115`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.115](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** The Borg Reclamation Project (text key `STH_agency.115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_agency_events.txt`

## Description

The project will only be able to grow and complete its goals with more dedicated scientific minds, we would welcome anyone who wishes to work at the Artifact.

## Trigger Conditions

The event can only fire if:

- Target "borg reclamation project" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"talkingToBRP"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - Remember this as target *"brp_loanLeader1"*
- **If the following is true:**
  - Target "brp loanLeader1" exists
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader Class: Scientist
      - **None of these:**
        - Is the same as Target "brp loanLeader1"
    - Remember this as target *"brp_loanLeader2"*

## Options (3)

1. Assign Scientist \[brp_loanLeader1.GetName\].
2. Assign Scientist \[brp_loanLeader2.GetName\].
3. Back.

## Option 1 of 3: Assign Scientist \[brp_loanLeader1.GetName\].

Button text key: `STH_agency.115.a`

### Shows if

The option is only shown if:

- Target "brp loanLeader1" exists

### Effects

- **Response text:** We welcome the inclusion of \[brp_loanLeader1.GetName\] into our team and will make room for them within the project.
- **Target "brp loanLeader1":**
  - Add Scaling Leader Influence: **yes**
  - Set Secondment Flags: **yes**
- ***Behind the scenes:***
  - **Target "brp loanLeader1":**
    - Set leader flag *"BRP_Loaned_From:@Root"*
    - Set leader flag *"BRP_exchange"*
    - Exile leader as: BRPloanCandidate
  - **Target "borg reclamation project":**
    - **The leader:**
      - Remember this as target *"BRPoriginalLeader"*
      - Unassign leader
    - Set Leader: BRPloanCandidate
    - **The leader:**
      - Unassign leader
    - Assign leader: Target "BRPoriginalLeader"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- **More likely (x10)** if Target "brp loanLeader1" exists

### Flags set

`BRP_exchange`, `BRP_Loaned_From:@Root`

## Option 2 of 3: Assign Scientist \[brp_loanLeader2.GetName\].

Button text key: `STH_agency.115.b`

### Shows if

The option is only shown if:

- Target "brp loanLeader2" exists

### Effects

- **Response text:** We welcome the inclusion of \[brp_loanLeader2.GetName\] into our team and will make room for them within the Artifact.
- **Target "brp loanLeader2":**
  - Add Scaling Leader Influence: **yes**
  - Set Secondment Flags: **yes**
- ***Behind the scenes:***
  - **Target "brp loanLeader2":**
    - Set leader flag *"BRP_Loaned_From:@Root"*
    - Set leader flag *"BRP_exchange"*
    - Exile leader as: BRPloanCandidate
  - **Target "borg reclamation project":**
    - **The leader:**
      - Remember this as target *"BRPoriginalLeader"*
      - Unassign leader
    - Set Leader: BRPloanCandidate
    - **The leader:**
      - Unassign leader
    - Assign leader: Target "BRPoriginalLeader"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Flags set

`BRP_exchange`, `BRP_Loaned_From:@Root`

## Option 3 of 3: Back.

Button text key: `STH_agency.70.z`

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

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`) - via option 5 "Assign a scientist to the project."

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
- depth 7: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.115.md) (`STH_agency.115`) <- **this event**

## Flags set by this event

`BRP_exchange`, `BRP_Loaned_From:@Root`, `talkingToBRP`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
