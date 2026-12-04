# Medical Conference

- **Type:** Event
- **ID:** `STH_militaryship.180`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.180](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.180)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Medical Conference (text key `STH_militaryship.180.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Greetings, \[Root.GetRulerTitle\].

One of our leading Doctors \[leader_doctor.GetName\] has been invited to attend a medical conference by \[leader_doctor_country.GetName\] to attend as the keynote speaker. The conference will be held on \[doctor_conf_location.GetName\] and is open to medical professionals across the quadrant, whilst Dr \[leader_doctor.GetName\] has been requested by name, we are free to send a replacement.

## Trigger Conditions

The event can only fire if:

- **For any owned leader where:**
  - Leader Class: Scientist
  - Is Medical Leader: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - Is Medical Leader: **yes**
  - Remember this as target *"leader_doctor"*
- **Random Neighbor Country:**
  - **Where:**
    - **Not:** Is at war with The root scope -> The owner
    - Is not an Assimilator
  - Remember this as target *"leader_doctor_country"*
  - **Random Controlled Planet:**
    - **Where:**
      - Is a colony
    - Remember this as target *"doctor_conf_location"*

## Options (4)

1. Accept the invite.
2. Accept the invite.
3. Accept the invite.
4. Decline the invite.

## Option 1 of 4: Accept the invite.

Button text key: `STH_militaryship.180.a`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Has trait **Doctor**

### Effects

- **Enable special project:**
  - Name: Medical Conference
  - Location: Event Target:Doctor Conf Location

## Option 2 of 4: Accept the invite.

Button text key: `STH_militaryship.180.a`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Has trait **Medical Consultant**

### Effects

- **Enable special project:**
  - Name: Medical Conference
  - Location: Event Target:Doctor Conf Location

## Option 3 of 4: Accept the invite.

Button text key: `STH_militaryship.180.a`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Has trait **Chief Medical Officer**

### Effects

- **Enable special project:**
  - Name: Medical Conference
  - Location: Event Target:Doctor Conf Location

## Option 4 of 4: Decline the invite.

Button text key: `STH_militaryship.180.b`

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [Medical Conference](https://www.stnewhorizons.org/ai/events/STH_militaryship.180.md) (`STH_militaryship.180`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
