# The Treaty of Algeron

- **Type:** Event
- **ID:** `STH_tomed.30`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.30](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** The Treaty of Algeron (text key `STH_tomed.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_silenceHasLease2` ([image](https://www.stnewhorizons.org/pictures/silenceHasLease2.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

As both sides sit down to talk, the Federation open the talks with a reasonable request for both sides to withdraw their ships to their own sides of the border.

Now is our turn to propose a counter proposal.

## Options (3)

1. Agree and withdraw our forces.
2. Agree, but insist on a cloaking ban.
3. Reject and declare war.

## Option 1 of 3: Agree and withdraw our forces.

Button text key: `STH_tomed.30.a`

### Effects

- Set country flag *"romulan_tomed_algeron_withdraw"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"federation_tomed_algeron_withdraw"*
    - Trigger event [STH_tomed.31](https://www.stnewhorizons.org/ai/events/STH_tomed.31.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.31.md) (`STH_tomed.31`)

### Flags set

`federation_tomed_algeron_withdraw`, `romulan_tomed_algeron_withdraw`

## Option 2 of 3: Agree, but insist on a cloaking ban.

Button text key: `STH_tomed.30.b`

### Shows if

The option is only shown if:

- **Any one of:**
  - Is AI-controlled
  - Country flag *"romulan_tomed_incident_discovered_cloaking"* is set OR Global flag *"romulan_tomed_fed_cloaking_yes"* is set

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"federation_tomed_algeron_cloakban"*
    - Trigger event [STH_tomed.31](https://www.stnewhorizons.org/ai/events/STH_tomed.31.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 25`
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set
- **+1000 priority**

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.31.md) (`STH_tomed.31`)

### Flags set

`federation_tomed_algeron_cloakban`

## Option 3 of 3: Reject and declare war.

Button text key: `STH_tomed.30.c`

### Effects

- **Declare War:**
  - **Target:** event_target:united_federation_of_planets
  - Attacker War Goal: Wg Demilitarisation
  - Name: Romulan-Federation Tomed Incident
- ***Behind the scenes:***
  - **Target "united federation of planets":**
    - Trigger event [STH_tomed.33](https://www.stnewhorizons.org/ai/events/STH_tomed.33.md) after 1 days

### Triggers events

- [War declared](https://www.stnewhorizons.org/ai/events/STH_tomed.33.md) (`STH_tomed.33`)

## Triggered By (1)

Events that fire this event:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.29.md) (`STH_tomed.29`) - via option 1 "Insist on the withdrawal of all troops."

## Triggers (2)

Events this event fires:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.31.md) (`STH_tomed.31`) - from option 1, option 2
- [War declared](https://www.stnewhorizons.org/ai/events/STH_tomed.33.md) (`STH_tomed.33`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 11: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.28.md) (`STH_tomed.28`)
- depth 12: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.29.md) (`STH_tomed.29`)
- depth 13: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.30.md) (`STH_tomed.30`) <- **this event**

## Flags set by this event

`federation_tomed_algeron_cloakban`, `federation_tomed_algeron_withdraw`, `romulan_tomed_algeron_withdraw`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
