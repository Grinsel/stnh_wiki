# Starfleet Security Report

- **Type:** Event
- **ID:** `STH_tomed.3`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.3](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Starfleet Security Report (text key `STH_tomed.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

Sir! \[tomed_federation_leader.GetName\] reporting! Our sensors trained on the Romulan border have detected a massive build-up of the Romulan Navy, a clear demonstration of their military might, and a provocation against us.

In addition we have had multiple reports of Imperial Warbirds crossing the border and making incursions into our territory around \[tomed_incident_planet2.GetName\] which houses a number of vital research projects.

## Trigger Conditions

The event can only fire if:

- **Not:** Is at war with Target "romulan star empire"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 50`
      - Is Military Leader: **yes**
    - **Modifier:**
      - `add = 100`
      - Is Security Leader: **yes**
  - Set leader flag *"tomed_federation_leader"*
  - Remember this globally as target *"tomed_federation_leader"*
- **Random System Within Border:**
  - **Where:**
    - **Any one of:**
      - **Any Neighbor System:**
        - Is owned by Target "romulan star empire"
      - **Any System Planet Colony:**
        - Planet flag *"planet_tomed"* is set
      - **Any Neighbor System:**
        - Is owned by Target "tng nz country"
      - Star flag *"berengaria_system"* is set
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - Star flag *"tomed_system"* is set
    - **Modifier:**
      - `add = 10000`
      - **Any Neighbor System:**
        - Is owned by Target "romulan star empire"
  - **Random System Planet:**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `add = 1000000`
        - Planet flag *"planet_tomed"* is set
      - **Modifier:**
        - `add = 100000`
        - Is a colony
    - Set planet flag *"tomed_incident_planet2"*
    - Remember this as target *"tomed_incident_planet2"*

## Options (4)

1. Provide our own demonstration of power.
2. Back down from confrontation.
3. Speed up our cloaking tech research.
4. Provide our own demonstration of power.

## Option 1 of 4: Provide our own demonstration of power.

Button text key: `STH_tomed.3.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Set country flag *"federation_tomed_incident_provoke"*
- **Enable special project:**
  - Name: Reinforce the Romulan Border
  - Location: Event Target:Tomed Incident Planet2
- **Enable special project:**
  - Name: Reinforce the Romulan Border
  - Location: Event Target:Tomed Incident Planet2

### Flags set

`federation_tomed_incident_provoke`

## Option 2 of 4: Back down from confrontation.

Button text key: `STH_tomed.3.b`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Set country flag *"federation_tomed_incident_no"*
- **Add Trust:**
  - `amount = 35`
  - Who: Event Target:Romulan Star Empire
- **Target "romulan star empire":**
  - Apply opinion modifier *"opinion_trust"* towards Target "united federation of planets"
  - Trigger event [STH_tomed.4](https://www.stnewhorizons.org/ai/events/STH_tomed.4.md) after 3 days (random delay up to 1 days)

### Triggers events

- [Federation Backs Down](https://www.stnewhorizons.org/ai/events/STH_tomed.4.md) (`STH_tomed.4`)

### Flags set

`federation_tomed_incident_no`

## Option 3 of 4: Speed up our cloaking tech research.

Button text key: `STH_tomed.3.c`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Set country flag *"federation_tomed_incident_cloaking"*
- **Target "romulan star empire":**
  - Trigger event [STH_tomed.5](https://www.stnewhorizons.org/ai/events/STH_tomed.5.md) after 3 days (random delay up to 1 days)
  - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"

### Triggers events

- [Federation Backs Down](https://www.stnewhorizons.org/ai/events/STH_tomed.5.md) (`STH_tomed.5`)

### Flags set

`federation_tomed_incident_cloaking`

## Option 4 of 4: Provide our own demonstration of power.

Button text key: `STH_tomed.3.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 10`
      - The leader exists
    - **Modifier:**
      - `add = 100`
      - The leader exists
      - **The leader:**
        - Leader flag *"tomed_federation_leader"* is set
  - Set Location: Event Target:Tomed Incident Planet2
- Set country flag *"federation_tomed_incident_provoke"*
- **Target "romulan star empire":**
  - Trigger event [STH_tomed.11](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) after 15 days (random delay up to 7 days)

### Triggers events

- [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)

### Flags set

`federation_tomed_incident_provoke`

## Triggered By (1)

Events that fire this event:

- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`) - via option 4 "Demonstrate the Power of Romulus."

## Triggers (3)

Events this event fires:

- [Federation Backs Down](https://www.stnewhorizons.org/ai/events/STH_tomed.4.md) (`STH_tomed.4`) - from option 2
- [Federation Backs Down](https://www.stnewhorizons.org/ai/events/STH_tomed.5.md) (`STH_tomed.5`) - from option 3
- [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`) <- **this event**

## Flags set by this event

`federation_tomed_incident_cloaking`, `federation_tomed_incident_no`, `federation_tomed_incident_provoke`, `tomed_federation_leader`, `tomed_incident_planet2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
