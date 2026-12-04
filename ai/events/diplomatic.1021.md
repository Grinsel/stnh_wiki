# Incoming Transmission

- **Type:** Event
- **ID:** `diplomatic.1021`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1021](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `diplomatic_events_2.txt`

## Description

The \[From.GetName\] objects in the strongest possible terms to the provocative military exercise currently being held in the \[exercise_system.GetName\] system by \[Root.GetSpeciesName\] naval units.

To stage fleet maneuvers on such an unprecedented scale so close to our borders can only be construed as a thinly veiled threat. Our own forces have been placed on maximum alert, and our fleet commanders have been instructed to respond to any border violations with overwhelming force.

## Options (3)

1. Tell the \[From.GetSpeciesNamePlural\] to stay out of our affairs!
2. We can't afford an incident... cancel the exercise.
3. Our diplomats will smooth things over.

## Option 1 of 3: Tell the \[From.GetSpeciesNamePlural\] to stay out of our affairs!

Button text key: `diplomatic.1021.a`

**Tooltip:** *We make a hard-line diplomatic response to their obnoxious little protest.* (key `exercise_diplomatic_hardline`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [diplomatic.1022](https://www.stnewhorizons.org/ai/events/diplomatic.1022.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`
- **More likely (x10)** if
  - Relative power: \[{"who":"from"},{"category":"fleet"},{"value":"overwhelming"}\]
- **More likely (x10)** if
  - Is Domineering To: From OR Is Unfriendly To: From OR Is Patronizing To: From OR Is Dismissive To: From OR Is hostile to The source
- **More likely (x10)** if Is Rival: From
- **More likely (x5)** if
  - Relative power: \[{"who":"from"},{"category":"fleet"},{"value":"superior"}\]

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1022.md) (`diplomatic.1022`)

## Option 2 of 3: We can't afford an incident... cancel the exercise.

Button text key: `diplomatic.1021.b`

**Tooltip:** *We cancel our ongoing fleet maneuvers to improve relations with the \[From.GetName\]. The military will not be pleased.* (key `exercise_diplomatic_canceled`)

### Effects

- Apply modifier **"Canceled Fleet Maneuvers"** for 1800 days
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [diplomatic.1023](https://www.stnewhorizons.org/ai/events/diplomatic.1023.md) after 3 days
  - **If the following is true:**
    - Has Special Project: Conduct Fleet Maneuvers
  - **Then do:**
    - **Abort Special Project:**
      - Type: Conduct Fleet Maneuvers
    - Stop processing
  - **If the following is true:**
    - Has Special Project: Conduct Fleet Maneuvers
  - **Then do:**
    - **Abort Special Project:**
      - Type: Conduct Fleet Maneuvers
    - Stop processing
  - **If the following is true:**
    - Has Special Project: Conduct Fleet Maneuvers
  - **Then do:**
    - **Abort Special Project:**
      - Type: Conduct Fleet Maneuvers
    - Stop processing

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`
- **More likely (x10)** if
  - Relative power: \[{"who":"from"},{"category":"fleet"},{"value":"pathetic"}\]
- **More likely (x10)** if Has **Fanatic Pacifist** ethic
- **More likely (x10)** if Is Threatened To: From
- **More likely (x5)** if
  - Relative power: \[{"who":"from"},{"category":"fleet"},{"value":"inferior"}\]
- **More likely (x5)** if Has **Pacifist** ethic

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1023.md) (`diplomatic.1023`)

## Option 3 of 3: Our diplomats will smooth things over.

Button text key: `diplomatic.1021.c`

**Tooltip:** *We make a conciliatory response to lessen the diplomatic damage, but the exercise continues.* (key `exercise_diplomatic_conciliatory`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [diplomatic.1024](https://www.stnewhorizons.org/ai/events/diplomatic.1024.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`
- **More likely (x10)** if Is Cordial To: From

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1024.md) (`diplomatic.1024`)

## Triggered By (1)

Events that fire this event:

- [Intelligence on \[From.Owner.GetSpeciesName\] Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1020.md) (`diplomatic.1020`) - via option 1 "Lodge a diplomatic protest!"

## Triggers (3)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1022.md) (`diplomatic.1022`) - from option 1
- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1023.md) (`diplomatic.1023`) - from option 2
- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1024.md) (`diplomatic.1024`) - from option 3

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1010`](https://www.stnewhorizons.org/ai/events/diplomatic.1010.md)
- depth 1: [Fleet Maneuvers: Collisions](https://www.stnewhorizons.org/ai/events/diplomatic.1011.md) (`diplomatic.1011`)
- depth 1: [Fleet Maneuvers: Ships Lost](https://www.stnewhorizons.org/ai/events/diplomatic.1012.md) (`diplomatic.1012`)
- depth 1: [Fleet Maneuvers: Promising Officer](https://www.stnewhorizons.org/ai/events/diplomatic.1013.md) (`diplomatic.1013`)
- depth 1: [Fleet Maneuvers: Public Interest](https://www.stnewhorizons.org/ai/events/diplomatic.1014.md) (`diplomatic.1014`)
- depth 1: [Intelligence on \[From.Owner.GetSpeciesName\] Maneuvers](https://www.stnewhorizons.org/ai/events/diplomatic.1020.md) (`diplomatic.1020`)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1021.md) (`diplomatic.1021`) <- **this event**
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1022.md) (`diplomatic.1022`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1023.md) (`diplomatic.1023`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/diplomatic.1024.md) (`diplomatic.1024`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
