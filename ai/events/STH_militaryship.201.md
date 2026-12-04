# Second Contact Mission

- **Type:** Event
- **ID:** `STH_militaryship.201`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.201](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Second Contact Mission (text key `STH_militaryship.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_second_contact` ([image](https://www.stnewhorizons.org/pictures/second_contact.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

The term second contact is used to describe the subsequent official encounter between representatives of two species or governments following first contact and can be critical to building a new relationship, however it is not the most glamorous assignment and is often left to the support vessels whilst the heroes take on more exciting missions.

Second contact was seen as important as it allowed the facilitation of continued communication and to ensure that all administrative documentation were complete and correct.

When it comes to selecting an Admiral for this mission sometimes it pays to be on the lower decks.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"second_contact_cooldown"* is set
- **For any country where:**
  - Country flag *"second_contact_country"* is set
  - **The capital planet:**
    - **The star system:**
      - Has Access Fleet: ROOT

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"second_contact_cooldown"*
- **The source:**
  - Remember this as target *"second_contact_country"*

## Options (3)

1. Begin Second Contact.
2. Cancel Mission.
3. No need for a second contact mission.

## Option 1 of 3: Begin Second Contact.

Button text key: `STH_militaryship.201.a`

### Shows if

The option is only shown if:

- **The source's source:**
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic

### Effects

- **The source:**
  - **The owner:**
    - Set country flag *"second_contact_country"*
  - **Set Closed Borders:**
    - Who: FROM
    - Status: **no**
    - +360 Forced
- **Enable special project:**
  - Name: Second Contact Mission
  - Location: From.Capital Scope

### Flags set

`second_contact_country`

## Option 2 of 3: Cancel Mission.

Button text key: `STH_militaryship.201.b`

### Shows if

The option is only shown if:

- **The source's source:**
  - Has **Xenophobe** ethic
  - Has **Fanatic Xenophobe** ethic

### Effects

- **The source's source:**
  - Set country flag *"second_contact_country"* (360 days)
- **Enable special project:**
  - Name: Second Contact Mission
  - Location: Fromfrom.Capital Scope

### Flags set

`second_contact_country`

## Option 3 of 3: No need for a second contact mission.

Button text key: `STH_militaryship.201.c`

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.200`](https://www.stnewhorizons.org/ai/events/STH_militaryship.200.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [Communications Established](https://www.stnewhorizons.org/ai/events/action.11.md) (`action.11`)
- depth 3: [`STH_militaryship.200`](https://www.stnewhorizons.org/ai/events/STH_militaryship.200.md)
- depth 4: [Second Contact Mission](https://www.stnewhorizons.org/ai/events/STH_militaryship.201.md) (`STH_militaryship.201`) <- **this event**

## Flags set by this event

`second_contact_cooldown`, `second_contact_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
