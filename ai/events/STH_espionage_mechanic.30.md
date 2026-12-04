# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.30`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.30](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

By focusing efforts inward, Intelligence is able to root out disruptive, radical elements that might threaten the \[Root.GetName\].

## Trigger Conditions

The event can only fire if:

- Has Espionage Mechanics: **yes**

## Options (4)

1. Low-intensity operations.
2. Medium-intensity operations.
3. High-intensity operations.
4. Back.

## Option 1 of 4: Low-intensity operations.

Button text key: `STH_espionage_mechanic.30.a`

### Effects

- ***Behind the scenes:***
  - Remove modifier **"Minimal Counterintelligence"**
  - Remove modifier **"Counterintelligence"**
  - Remove modifier **"Intensive Counterintelligence"**
  - Apply modifier **"Minimal Counterintelligence"** for 720 days

## Option 2 of 4: Medium-intensity operations.

Button text key: `STH_espionage_mechanic.30.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 200

### Effects

- Medium Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Remove modifier **"Minimal Counterintelligence"**
  - Remove modifier **"Counterintelligence"**
  - Remove modifier **"Intensive Counterintelligence"**
  - Apply modifier **"Counterintelligence"** for 720 days

## Option 3 of 4: High-intensity operations.

Button text key: `STH_espionage_mechanic.30.c`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 500

### Effects

- Large Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Remove modifier **"Minimal Counterintelligence"**
  - Remove modifier **"Counterintelligence"**
  - Remove modifier **"Intensive Counterintelligence"**
  - Apply modifier **"Intensive Counterintelligence"** for 720 days

## Option 4 of 4: Back.

Button text key: `STH_espionage_mechanic.30.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.2](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md)

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)

## Triggered By (1)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) - via option 2 "Domestic Suppression."

## Triggers (1)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`) - from option 4

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.30.md) (`STH_espionage_mechanic.30`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
