# The Borg Reclamation Project

- **Type:** Event
- **ID:** `STH_agency.112`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.112](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.112)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** The Borg Reclamation Project (text key `STH_agency.112.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_agency_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings, \[Root.Leader.GetTitle\] \[Root.Leader.GetName\], I am Administrator \[borg_reclamation_project.Leader.GetName\] of the Borg Reclamation Project. Together we are changing the lives of the assimilated and the X-Bs here at the Artifact.

What can the project do for you today?

**Condition** (this text is used if):

- Country flag *"BRP_member"* is set

## Description variant 2 of 2

Greetings, \[Root.Leader.GetTitle\] \[Root.Leader.GetName\], I am Administrator \[borg_reclamation_project.Leader.GetName\] of the Borg Reclamation Project. We are doing amazing things here at the project and changing the lives of the assimilated and the X-Bs here at the Artifact, we would welcome a closer working relationship.

What can the project do for you today?

**Condition** (this text is used if):

- **Not:** Country flag *"BRP_member"* is set

## Trigger Conditions

The event can only fire if:

- Target "borg reclamation project" exists
- **FROM:**
  - Is the same as Target "borg reclamation project"
- **Not:** Country flag *"talkingToBRP"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"BRPleader"*
- Set country flag *"talkingToBRP"*

## Options (7)

1. Tell us more about the about the project.
2. Join the project.
3. Withdraw from the project.
4. Request a scientist to work with us.
5. Assign a scientist to the project.
6. Request research data.
7. Exit.

## Option 1 of 7: Tell us more about the about the project.

Button text key: `STH_agency.112.q`

### Effects

- **Response text:** The project was put together as a cross species project to bring the best scientific minds together to investigate the Borg Artifact that arrived in Romulan space some years ago.
- *Dialog only - no gameplay effects*

## Option 2 of 7: Join the project.

Button text key: `STH_agency.112.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"BRP_member"* is set
- Has Energy Credits: Amount: at least 150

### Effects

- **Response text:** Thank you for joining, together we can make great strides in understanding and helping the Borg.
- Apply modifier **"Borg Reclamation Project"** for -1 days
- Gain Energy Credits -150
- ***Behind the scenes:***
  - Set country flag *"BRP_member"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Flags set

`BRP_member`

## Option 3 of 7: Withdraw from the project.

Button text key: `STH_agency.112.b`

### Shows if

The option is only shown if:

- Country flag *"BRP_member"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_agency.111](https://www.stnewhorizons.org/ai/events/STH_agency.111.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.111.md) (`STH_agency.111`)

## Option 4 of 7: Request a scientist to work with us.

Button text key: `STH_agency.112.c`

### Shows if

The option is only shown if:

- Country flag *"BRP_member"* is set
- **Target "borg reclamation project":**
  - **For any owned leader where:**
    - Leader flag *"BRP_exchange"* is set
    - **Not:** Leader flag *"BRP_Loaned_From:@Root"* is set
- Has Influence: Amount: at least 100

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_agency.114](https://www.stnewhorizons.org/ai/events/STH_agency.114.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- **More likely (x5)** if
  - **Target "borg reclamation project":**
    - **For any owned leader where:**
      - Leader flag *"BRP_exchange"* is set

### Triggers events

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.114.md) (`STH_agency.114`)

## Option 5 of 7: Assign a scientist to the project.

Button text key: `STH_agency.112.d`

### Shows if

The option is only shown if:

- Country flag *"BRP_member"* is set
- **For any owned leader where:**
  - **None of these:**
    - Is Heroic Leader: **yes**
    - Has trait **Heroic Engineer**
    - Has trait **Tal Shiar Operative**
    - Has trait **Zhat Vash Operative**
  - Leader Class: Scientist

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_agency.115](https://www.stnewhorizons.org/ai/events/STH_agency.115.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- **More likely (x5)** if
  - **For any owned leader where:**
    - **None of these:**
      - Has trait **Legendary Admiral**
      - Has trait **Heroic Engineer**
      - Has trait **Tal Shiar Operative**
      - Has trait **Zhat Vash Operative**
    - Leader Class: Scientist

### Triggers events

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.115.md) (`STH_agency.115`)

## Option 6 of 7: Request research data.

Button text key: `STH_agency.112.e`

### Shows if

The option is only shown if:

- Country flag *"BRP_member"* is set
- **Not:** Country flag *"BRP_research_cooldown"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_agency.116](https://www.stnewhorizons.org/ai/events/STH_agency.116.md)

### Triggers events

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.116.md) (`STH_agency.116`)

## Option 7 of 7: Exit.

Button text key: `STH_agency.50.z`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"talkingToBRP"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

## Triggered By (6)

Events that fire this event:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.104.md) (`STH_agency.104`) - via option 1 "Join the project."
- [`STH_agency.110`](https://www.stnewhorizons.org/ai/events/STH_agency.110.md) - via its own effects (not a specific option)
- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.111.md) (`STH_agency.111`) - via option 2 "We change our minds."
- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.114.md) (`STH_agency.114`) - via option 3 "Back."
- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.115.md) (`STH_agency.115`) - via option 3 "Back."
- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.116.md) (`STH_agency.116`) - via option 2 "Back."

## Triggers (4)

Events this event fires:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.111.md) (`STH_agency.111`) - from option 3
- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.114.md) (`STH_agency.114`) - from option 4
- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.115.md) (`STH_agency.115`) - from option 5
- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.116.md) (`STH_agency.116`) - from option 6

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`)
- depth 4: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) (`STH_agency.101`)
- depth 5: [`STH_agency.110`](https://www.stnewhorizons.org/ai/events/STH_agency.110.md)
- depth 6: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`) <- **this event**

## Flags set by this event

`BRP_member`, `talkingToBRP`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
