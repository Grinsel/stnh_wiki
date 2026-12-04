# Invaders Ship Destroyed

- **Type:** Event
- **ID:** `STH_andromeda.7`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.7](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Invaders Ship Destroyed (text key `STH_andromeda.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

Despite putting up a tough fight the mysterious ship has finally been destroyed thanks to the brilliant efforts of our fleets. Maybe this will bring justice for those who lost their lives and provide the answers we need to understand why we are under attack.

## Trigger Conditions

The event can only fire if:

- Global flag *"andromeda_invasion_started"* is set
- The source exists
- **The source:**
  - Country flag *"andromeda_vanguard_attack_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_andromeda.7 - Andromedan Destroyed"*
- **The source:**
  - **If the following is true:**
    - **None of the following:**
      - **For any owned fleet where:**
        - *Always*
  - **Then do:**
    - Destroy country: yes

## Options (2)

1. Time for answers.
2. Time for answers.

## Option 1 of 2: Time for answers.

Button text key: `STH_andromeda.7.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- Trigger event [STH_andromeda.8](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) after 1 days

### Triggers events

- [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)

## Option 2 of 2: Time for answers.

Button text key: `STH_andromeda.7.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- Trigger event [STH_andromeda.9](https://www.stnewhorizons.org/ai/events/STH_andromeda.9.md) after 1 days

### Triggers events

- [Incoming hail from Starfleet](https://www.stnewhorizons.org/ai/events/STH_andromeda.9.md) (`STH_andromeda.9`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (2)

Events this event fires:

- [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`) - from option 1
- [Incoming hail from Starfleet](https://www.stnewhorizons.org/ai/events/STH_andromeda.9.md) (`STH_andromeda.9`) - from option 2

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [Invaders Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.7.md) (`STH_andromeda.7`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
