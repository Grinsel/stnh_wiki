# The Treaty of Algeron

- **Type:** Event
- **ID:** `STH_tomed.28`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.28](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** The Treaty of Algeron (text key `STH_tomed.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulanStarfleet` ([image](https://www.stnewhorizons.org/pictures/romulan_starfleet_standoff.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

We have received word from the Romulan Praetor, it appears they are willing to talk and have named \[treaty_of_algeron_planet.GetName\] as a suitable location to host this critical conference.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **Any one of:**
      - **The planet:**
        - Planet flag *"planet_algeron"* is set
      - Is not the capital
      - **The star system:**
        - **Any Neighbor System:**
          - Is owned by Target "romulan star empire"
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 1000`
      - **The planet:**
        - Planet flag *"planet_algeron"* is set
    - **Modifier:**
      - `add = 10`
      - **The star system:**
        - **Any Neighbor System:**
          - Is owned by Target "romulan star empire"
  - Remember this as target *"treaty_of_algeron_planet"*
  - **The planet:**
    - Set planet flag *"treaty_of_algeron_planet"*

## Options (4)

1. Send a leader.
2. Send the Science Flagship.
3. Send the Military Flagship.
4. Send the Military Flagship.

## Option 1 of 4: Send a leader.

Button text key: `STH_tomed.28.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Treaty of Algeron
  - Location: Event Target:Treaty Of Algeron Planet

## Option 2 of 4: Send the Science Flagship.

Button text key: `STH_tomed.28.b`

### Requires

The option can only be picked if:

- **For any owned ship where:**
  - Ship flag *"science_ship_enterprise"* is set
- **For any owned leader where:**
  - Leader Class: Scientist
  - Is Heroic Leader: **yes**

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Treaty of Algeron
  - Location: Event Target:Treaty Of Algeron Planet

## Option 3 of 4: Send the Military Flagship.

Button text key: `STH_tomed.28.c`

### Requires

The option can only be picked if:

- **For any owned ship where:**
  - Ship flag *"military_ship_enterprise"* is set OR Ship flag *"hero_ship_enterprise"* is set OR Ship flag *"hero_ship_enterpriseB"* is set
- **For any owned leader where:**
  - Is Stnh Commander: **yes**
  - Is Heroic Leader: **yes**

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Treaty of Algeron
  - Location: Event Target:Treaty Of Algeron Planet

## Option 4 of 4: Send the Military Flagship.

Button text key: `STH_tomed.28.c`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
    - The leader exists
  - Trigger event [STH_tomed.29](https://www.stnewhorizons.org/ai/events/STH_tomed.29.md) after 30 days

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.29.md) (`STH_tomed.29`)

## Triggered By (1)

Events that fire this event:

- [Incoming Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_tomed.25.md) (`STH_tomed.25`) - via option 1 "Agree to the talks."

## Triggers (1)

Events this event fires:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.29.md) (`STH_tomed.29`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`)
- depth 8: [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md)
- depth 9: [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.23.md) (`STH_tomed.23`)
- depth 10: [Incoming Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_tomed.25.md) (`STH_tomed.25`)
- depth 11: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.28.md) (`STH_tomed.28`) <- **this event**

## Flags set by this event

`treaty_of_algeron_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
