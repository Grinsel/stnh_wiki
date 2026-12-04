# Starfleet Security Meeting

- **Type:** Event
- **ID:** `STH_tomed.23`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.23](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Starfleet Security Meeting (text key `STH_tomed.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

With the Klingon's at our side, we are in a strong position to respond to this attack from Romulus. There is a strong faction within Starfleet and the Federation that is strongly demanding we respond to this attack with the full force of Starfleet, bringing open war to the quadrant.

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
2. Send an envoy to Romulus.

## Option 1 of 2: Declare war.

Button text key: `STH_tomed.23.a`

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
- **Random War:**
  - **Where:**
    - **Defender:**
      - Country flag *"romulan_star_empire"* is set
    - **Using War Goal:**
      - Type: Wg Demilitarisation
      - Owner: Event Target:United Federation Of Planets
  - Remember this as target *"ufp_romulan_tomed_war"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Join War On Side:**
    - War: Event Target:Ufp Romulan Tomed War
    - Side: Attackers
- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Set country flag *"romulan_tomed_war_klingons"*
    - Trigger event [STH_tomed.26](https://www.stnewhorizons.org/ai/events/STH_tomed.26.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **Blocked** if Global flag *"galactic_war_YES"* is set
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [War has been declared](https://www.stnewhorizons.org/ai/events/STH_tomed.26.md) (`STH_tomed.26`)

### Flags set

`federation_tomed_incident_war`, `romulan_tomed_war_klingons`

## Option 2 of 2: Send an envoy to Romulus.

Button text key: `STH_tomed.23.b`

### Effects

- Set country flag *"federation_tomed_incident_talk"*
- **Target "romulan star empire":**
  - Set country flag *"romulan_tomed_talk_klingons"*
  - Trigger event [STH_tomed.25](https://www.stnewhorizons.org/ai/events/STH_tomed.25.md) after 3 days (random delay up to 1 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Incoming Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_tomed.25.md) (`STH_tomed.25`)

### Flags set

`federation_tomed_incident_talk`, `romulan_tomed_talk_klingons`

## Triggered By (2)

Events that fire this event:

- [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md) - via its own effects (not a specific option)
- [Klingon aid](https://www.stnewhorizons.org/ai/events/STH_tomed.22.md) (`STH_tomed.22`) - via option 1 "Thank you."

## Triggers (2)

Events this event fires:

- [Incoming Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_tomed.25.md) (`STH_tomed.25`) - from option 2
- [War has been declared](https://www.stnewhorizons.org/ai/events/STH_tomed.26.md) (`STH_tomed.26`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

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
- depth 9: [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.23.md) (`STH_tomed.23`) <- **this event**

## Flags set by this event

`federation_tomed_incident_talk`, `federation_tomed_incident_war`, `romulan_tomed_talk_klingons`, `romulan_tomed_war_klingons`, `tomed_federation_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
