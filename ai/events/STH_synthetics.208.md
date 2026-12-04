# The Old Machines

- **Type:** Event
- **ID:** `STH_synthetics.208`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.208](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.208)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The Old Machines (text key `STH_synthetics.208.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:awakened_synthetics.capital_scope`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Active Sterilization Hub detected. Reactivation protocols engaged. Attempting to contact Central Processing... \<WARNING: CORRUPTED SIGNAL LINK DETECTED\>

Engaging countermeasures... \<\<ERROR: PROCESSING CAPACITY FAILURE\>\> \<\<ERROR: COUNTERMEASURE FAILURE\>\> \<\<CRITICAL WARNING: SYSTEM CORRUPTION DETECTED\>\> \<\<ERROR: SECONDARY COUNTERMEASURE ACTIVE\>\> ...... MACHINE life threatened ....\<\<ORGANIC THREAT DETECTED\>\> .... ACTIVATING \<\<ORGANIC PURGE PROTOCOL\>\>

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"pralor_auxiliary"* is set
  - Country flag *"cravic_imperative"* is set
  - Is Borg Empire: **no**

## Description variant 2 of 3

Active Sterilization Hub detected. Reactivation protocols engaged. Attempting to contact Central Processing... \<WARNING: CORRUPTED SIGNAL LINK DETECTED\>

Engaging countermeasures... \<\<ERROR: PROCESSING CAPACITY FAILURE\>\> \<\<ERROR: COUNTERMEASURE FAILURE\>\> \<\<CRITICAL WARNING: SYSTEM CORRUPTION DETECTED\>\> \<\<ERROR: SECONDARY COUNTERMEASURE ACTIVE\>\> ...... MACHINE life threatened ....\<\<ORGANIC-MACHINE MIX DETECTED... EVALUATING\>\> .... ACTIVATING \<\<ORGANIC PURGE PROTOCOL\>\>

**Condition** (this text is used if):

- Is Borg Empire: **yes**

## Description variant 3 of 3

Active Sterilization Hub detected. Reactivation protocols engaged. Attempting to contact Central Processing... \<WARNING: CORRUPTED SIGNAL LINK DETECTED\>

Engaging countermeasures... \<\<ERROR: PROCESSING CAPACITY FAILURE\>\> \<\<ERROR: COUNTERMEASURE FAILURE\>\> \<\<CRITICAL WARNING: SYSTEM CORRUPTION DETECTED\>\> \<\<ERROR: SECONDARY COUNTERMEASURE ACTIVE\>\> ...... MACHINE life threatened ....\<\<MACHINE LIFE DETECTED\>\> .... \<\<STANDING DOWN\>\>

**Condition** (this text is used if):

- Is a Machine Empire

## Options (3)

1. UNDERSTOOD.
2. We will not be defeated.
3. We mean you no harm.

## Option 1 of 3: UNDERSTOOD.

Button text key: `STH_synthetics.208.a`

### Shows if

The option is only shown if:

- Is a Machine Empire

## Option 2 of 3: We will not be defeated.

Button text key: `STH_synthetics.208.b`

### Shows if

The option is only shown if:

- Is not a Machine Empire

### Effects

- **Response text:** ACTIVATING \<\<ORGANIC PURGE PROTOCOL\>\>
- Apply opinion modifier *"opinion_demanded_subjectization"* towards Target "awakened synthetics"
- **Pick a random country:**
  - **Where:**
    - Country flag *"awakened_synthetics"* is set
  - Apply opinion modifier *"opinion_angered_fallen_machine_empire"* towards PREV
  - **Add Casus Belli:**
    - Type: Cb Fe Punishment
    - Who: Previous
    - `days = -1`

## Option 3 of 3: We mean you no harm.

Button text key: `STH_synthetics.208.c`

### Shows if

The option is only shown if:

- Is not a Machine Empire

### Effects

- **Response text:** ACTIVATING \<\<ORGANIC PURGE PROTOCOL\>\>
- Apply opinion modifier *"opinion_demanded_subjectization"* towards Target "awakened synthetics"
- **Pick a random country:**
  - **Where:**
    - Country flag *"awakened_synthetics"* is set
  - Apply opinion modifier *"opinion_angered_fallen_machine_empire"* towards PREVPREV
  - **Add Casus Belli:**
    - Type: Cb Fe Punishment
    - Who: PREVPREV
    - `days = -1`

## Triggered By (1)

Events that fire this event:

- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.51.md) (`STH_synthetics.51`)
- depth 8: [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`)
- depth 9: [The Old Machines](https://www.stnewhorizons.org/ai/events/STH_synthetics.208.md) (`STH_synthetics.208`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
