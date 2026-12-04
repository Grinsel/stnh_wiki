# Wanderlust: The Drones Destroyed

- **Type:** Event
- **ID:** `country.1020`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1020](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Wanderlust: The Drones Destroyed (text key `country.1020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `country_events_2.txt`

## Description

The drones' IFF modules had been removed, likely a result of the Head Researcher's repairs, but their threat assessment processors remained intact and somewhat stressed by the Head's invasive procedures.

It is unlikely that the head meant for the drones to attack us, but fact remains that they covered the scientist's escape nicely.

Consult the Situation Log for a Special Project to track the Head from their last known location.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"scientist_probed"* is set
- The source exists
- **FROM:**
  - **Has Relation Flag:**
    - Who: ROOT
    - Flag: Scientist Probe Relation

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Remove country flag *"scientist_aggressor_probes"*
  - **Remove Relation Flag:**
    - Who: Root
    - Flag: Scientist Probe Relation

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- **FROMFROM:**
  - **The star system:**
    - **Random System Planet:**
      - **Where:**
        - Is Star: **yes**
      - **Enable special project:**
        - Name: Wanderlust: What Was Left Behind
        - Location: This
        - Owner: Root
- ***Behind the scenes:***
  - **The source:**
    - Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
