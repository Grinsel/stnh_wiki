# Borg Invasion

- **Type:** Event
- **ID:** `STH_borg_crisis.7`
- **Listed in:** [Events > STH_borg_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-borg-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.7](https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_crisis` (faction: borg, category: crisis, 14 events)
- **Title:** Borg Invasion (text key `STH_borg_crisis.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_borg_crisis.txt`

## Description

A large cube shaped vessel has been detected leaving a transwarp aperture and heading for habitable worlds. Based on the message received before the destruction of the automated monitoring systems and the power levels from it's weaponry from the vessel, we can assume a high level of hostility.

## Options (7)

1. Red Alert. We will engage the Borg.
2. Today is a Good Day to Die.
3. For Cardassia!
4. Defend the Empire!
5. There's no problem that can't be solved with money.
6. IMPURE. Cleanse this unnatural infestation.
7. We will fight this Borg.

## Option 1 of 7: Red Alert. We will engage the Borg.

Button text key: `STH_borg_crisis.7.a`

### Shows if

The option is only shown if:

- Is United Or UFP Earth: **yes**

### Effects

- ***Behind the scenes:***
  - Create Borg Country: **yes**

## Option 2 of 7: Today is a Good Day to Die.

Button text key: `STH_borg_crisis.7.b`

### Shows if

The option is only shown if:

- Country flag *"klingon_empire"* is set

### Effects

- ***Behind the scenes:***
  - Create Borg Country: **yes**

## Option 3 of 7: For Cardassia!

Button text key: `STH_borg_crisis.7.c`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set

### Effects

- ***Behind the scenes:***
  - Create Borg Country: **yes**

## Option 4 of 7: Defend the Empire!

Button text key: `STH_borg_crisis.7.d`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set

### Effects

- ***Behind the scenes:***
  - Create Borg Country: **yes**

## Option 5 of 7: There's no problem that can't be solved with money.

Button text key: `STH_borg_crisis.7.f`

### Shows if

The option is only shown if:

- Country flag *"ferengi_alliance"* is set

### Effects

- ***Behind the scenes:***
  - Create Borg Country: **yes**

## Option 6 of 7: IMPURE. Cleanse this unnatural infestation.

Button text key: `STH_borg_crisis.7.g`

### Shows if

The option is only shown if:

- Country flag *"tholian_assembly"* is set

### Effects

- ***Behind the scenes:***
  - Create Borg Country: **yes**

## Option 7 of 7: We will fight this Borg.

Button text key: `STH_borg_crisis.7.e`

### Shows if

The option is only shown if:

- **None of the following:**
  - Country flag *"cardassian_union"* is set OR Country flag *"united_federation_of_planets"* is set OR Country flag *"klingon_empire"* is set

### Effects

- ***Behind the scenes:***
  - Create Borg Country: **yes**

## Triggered By (3)

Events that fire this event:

- [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`) - via option 1 "Ignore these shadows."
- [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`) - via option 3 "Terminate the research."
- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`) - via option 1 "Send a small exploratory fleet.", option 2 "Send a large exploratory fleet.", option 4 "Terminate the research."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`)
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.2.md) (`STH_borg_crisis.2`)
- depth 1: [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`)
- depth 1: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`) <- **this event**
- depth 2: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.4.md) (`STH_borg_crisis.4`)
- depth 2: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`)
- depth 3: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.6.md) (`STH_borg_crisis.6`)
- depth 3: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.8.md) (`STH_borg_crisis.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
