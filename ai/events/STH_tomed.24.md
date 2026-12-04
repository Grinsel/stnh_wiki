# Starfleet Security Meeting

- **Type:** Event
- **ID:** `STH_tomed.24`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.24](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Starfleet Security Meeting (text key `STH_tomed.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

We stand alone against the power of Romulus. There is a strong faction within Starfleet and the Federation that is strongly demanding we respond to this attack with the full force of Starfleet, bringing open war to the quadrant.

Yet there are calmer voices who urge that we resolve this with words and not torpedoes, if the Romulan's really wanted war, then surely they would have already declared war on us?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: OR Is Military Leader:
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

## Options (2)

1. Declare war.
2. Attempt to talk.

## Option 1 of 2: Declare war.

Button text key: `STH_tomed.24.a`

### Effects

- Set country flag *"federation_tomed_incident_war"*
- **Add Casus Belli:**
  - Type: Cb Demilitarisation
  - Who: Event Target:Romulan Star Empire
  - `days = 360`
- **Declare War:**
  - **Target:** event_target:romulan_star_empire
  - Attacker War Goal: Wg Demilitarisation
  - Name: Federation-Romulan Tomed Incident
- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Set country flag *"romulan_tomed_war_no_klingons"*
    - Trigger event [STH_tomed.26](https://www.stnewhorizons.org/ai/events/STH_tomed.26.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **Blocked** if Global flag *"galactic_war_YES"* is set

### Triggers events

- [War has been declared](https://www.stnewhorizons.org/ai/events/STH_tomed.26.md) (`STH_tomed.26`)

### Flags set

`federation_tomed_incident_war`, `romulan_tomed_war_no_klingons`

## Option 2 of 2: Attempt to talk.

Button text key: `STH_tomed.24.b`

### Effects

- Set country flag *"federation_tomed_incident_talk"*
- **Target "romulan star empire":**
  - Set country flag *"romulan_tomed_talk_no_klingons"*
  - Trigger event [STH_tomed.25](https://www.stnewhorizons.org/ai/events/STH_tomed.25.md) after 3 days (random delay up to 1 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **+100 priority**

### Triggers events

- [Incoming Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_tomed.25.md) (`STH_tomed.25`)

### Flags set

`federation_tomed_incident_talk`, `romulan_tomed_talk_no_klingons`

## Triggered By (1)

Events that fire this event:

- [Romulus attacks the Federation](https://www.stnewhorizons.org/ai/events/STH_tomed.21.md) (`STH_tomed.21`) - via option 3 "Let them defend themselves."

## Triggers (2)

Events this event fires:

- [Incoming Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_tomed.25.md) (`STH_tomed.25`) - from option 2
- [War has been declared](https://www.stnewhorizons.org/ai/events/STH_tomed.26.md) (`STH_tomed.26`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [Romulus attacks the Federation](https://www.stnewhorizons.org/ai/events/STH_tomed.21.md) (`STH_tomed.21`)
- depth 10: [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.24.md) (`STH_tomed.24`) <- **this event**

## Flags set by this event

`federation_tomed_incident_talk`, `federation_tomed_incident_war`, `romulan_tomed_talk_no_klingons`, `romulan_tomed_war_no_klingons`, `tomed_federation_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
