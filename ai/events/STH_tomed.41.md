# Cloaking Technology

- **Type:** Event
- **ID:** `STH_tomed.41`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.41](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Cloaking Technology (text key `STH_tomed.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

Hi, I am \[fed_science_leader.GetName\] our science division has come to me with an exciting new proposal. Since we first engaged the Romulans and Klingon's we have been in fear and awe of their cloaking devices.

Our scientists believe we have uncovered its secrets and with some investment could replicate this technology to bring us onto a level playing field. It is remiss of me to mention that proceeding with this line of research could be seen as an act of aggression towards the Romulan or Klingon Empires...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - Remember this globally as target *"fed_science_leader"*

## Options (2)

1. Begin the research.
2. It is not worth the risk.

## Option 1 of 2: Begin the research.

Button text key: `STH_tomed.41.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 24
- Has Energy Credits: Amount: more than 249
- Has Minerals: Amount: more than 99
- Has Dilithium: Amount: more than 9

### Effects

- Gain Influence -25, Energy Credits -250, Minerals -100, Dilithium -10
- Set country flag *"romulan_tomed_fed_cloaking_yes"*
- Set global flag *"romulan_tomed_fed_cloaking_yes"*
- **Enable special project:**
  - Name: Research Cloaking Technology
  - Location: Root.Capital Scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x100)** if Global flag *"STH_canon_mode_on"* is set

### Flags set

`romulan_tomed_fed_cloaking_yes`

## Option 2 of 2: It is not worth the risk.

Button text key: `STH_tomed.41.b`

### Effects

- Set country flag *"romulan_tomed_fed_cloaking_no"*
- Set global flag *"romulan_tomed_fed_cloaking_no"*

### Flags set

`romulan_tomed_fed_cloaking_no`

## Flags set by this event

`romulan_tomed_fed_cloaking_no`, `romulan_tomed_fed_cloaking_yes`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
