# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.2`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.2](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[Root.GetRulerTitle\] \[Root.Leader.GetName\] has formally opened this year's session of the Intelligence Oversight Committee.

While the day to day operations are generally kept outside the review of \[Root.GetSpeciesAdj\] politicians, the \[Root.GetRulerTitle\] has by law and tradition the sole authority to set the strategic objectives.

With the Chairs of the various Subcommittees and the Minister of War, \[Root.Leader.GetName\] sets out \[Root.Leader.GetHerHis\] agenda for the next few years.

**Condition** (this text is used if):

- Has Tal Shiar: **yes**

## Description variant 2 of 3

\[Root.GetRulerTitle\] \[Root.Leader.GetName\] commences the year's session of the Intelligence Operations Review.

While the day to day operations are generally kept outside the review of the Central Command, the \[Root.GetRulerTitle\] has by law the sole authority to set the strategic objectives.

With the heads of the various departments and two senior Legates, \[Root.Leader.GetName\] sets out \[Root.Leader.GetHerHis\] agenda for the next few years.

**Condition** (this text is used if):

- Has Obsidian Order: **yes**

## Description variant 3 of 3

\[Root.GetRulerTitle\] \[Root.Leader.GetName\] has formally opened this year's session of the Intelligence Oversight Committee.

While day to day operations are generally kept outside the review of \[Root.GetSpeciesAdj\] politicians, the \[Root.GetRulerTitle\] has by law the sole authority to set the Intelligence's strategic objectives.

**Condition** (this text is used if):

- Has Generic Espionage: **yes**

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**
- **Not:** Has policy: *"twoyearly_OFF"*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_espionage_mechanic"* (600 days)
- **The leader:**
  - Remember this as target *"countryRuler"*

## Options (5)

1. Assassinate foreign leadership.
2. Domestic Suppression.
3. Tal Shiar Operative Missions.
4. Secret Agency recruitment.
5. End committee session.

## Option 1 of 5: Assassinate foreign leadership.

Button text key: `STH_espionage_mechanic.2.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.9](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)

## Option 2 of 5: Domestic Suppression.

Button text key: `STH_espionage_mechanic.2.g`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.30](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.30.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.30.md) (`STH_espionage_mechanic.30`)

## Option 3 of 5: Tal Shiar Operative Missions.

Button text key: `STH_espionage_mechanic.2.h`

### Shows if

The option is only shown if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 50
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 5
- Country flag *"romulan_star_empire"* is set
- **For any owned leader where:**
  - Has trait **Tal Shiar Operative**

### Effects

- Trigger event [STH_espionage_mechanic.50](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.50.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.50.md) (`STH_espionage_mechanic.50`)

## Option 4 of 5: Secret Agency recruitment.

Button text key: `STH_espionage_mechanic.2.i`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set
- **For any owned leader where:**
  - Has Total Skill: at least 4
  - **None of these:**
    - Has trait **Tal Shiar Operative**
    - Has trait **Zhat Vash Operative**
    - Has trait **Candidate to join the Zhat Vash**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_admonition.1002](https://www.stnewhorizons.org/ai/events/STH_admonition.1002.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_admonition.1002.md) (`STH_admonition.1002`)

## Option 5 of 5: End committee session.

Button text key: `STH_espionage_mechanic.2.f`

## Triggered By (9)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_admonition.1002.md) (`STH_admonition.1002`) - via option 3 "Back."
- [Tal Shiar Recruitment Candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1003.md) (`STH_admonition.1003`) - via option 2 "Back."
- [Zhat Vash recruitment candidate](https://www.stnewhorizons.org/ai/events/STH_admonition.1006.md) (`STH_admonition.1006`) - via option 2 "Back."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`) - via option 7 "Back."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.5.md) (`STH_espionage_mechanic.5`) - via option 7 "Back."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.7.md) (`STH_espionage_mechanic.7`) - via option 7 "Back."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`) - via option 7 "Back."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.30.md) (`STH_espionage_mechanic.30`) - via option 4 "Back."
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.50.md) (`STH_espionage_mechanic.50`) - via option 2 "Back."

## Triggers (4)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_admonition.1002.md) (`STH_admonition.1002`) - from option 4
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`) - from option 1
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.30.md) (`STH_espionage_mechanic.30`) - from option 2
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.50.md) (`STH_espionage_mechanic.50`) - from option 3

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) <- **this event**

## Flags set by this event

`recent_espionage_mechanic`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
