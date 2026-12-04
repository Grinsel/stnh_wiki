# A planet on the edge of destruction

- **Type:** Event
- **ID:** `STH_dreman_event.1`
- **Listed in:** [Events > STH_dreman_event](https://www.stnewhorizons.org/ai/events/groups/sth-dreman-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dreman_event&selectedEvent=STH_dreman_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_dreman_event&selectedEvent=STH_dreman_event.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dreman_event` (faction: romulan, category: anomaly, 7 events)
- **Title:** A planet on the edge of destruction (text key `STH_dreman_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_benev_selec` ([image](https://www.stnewhorizons.org/pictures/benev_selec.webp))
- **Source file:** `STH_anomaly_benev.txt`

## Description

As our earlier survey of the system indicated many of the planets in this star system have highly unusual geological instabilities. As a result of these instabilities the fifth planet of the system has already broken into pieces revealing deposits of dilithium deep in its crust. It is suspected that the primary cause for these strange instabilities experienced here are the unusually deep dilithium deposits found on the planets. Our earlier survey also revealed that one of the planets is inhabited.

The planet in question, Benev Selec, seems to be suffering from similar geological instabilities as the broken fifth planet and it is believed that its crust contains substantially more dilithium than that of the fifth planet. Just recently we have also intercepted a signal from an individual citizen of the inhabited planet asking, if anybody was out there.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Benev Selec
  - Remember this globally as target *"drema_benev"*

## Options (3)

1. We can't interfere in their development.
2. We must save the colony!
3. Crack the planet to gain the Dilithium.

## Option 1 of 3: We can't interfere in their development.

Button text key: `STH_dreman_event.1.a`

### Effects

- **Target "drema benev":**
  - **Carrier Event:**
    - Id: STH Dreman Event.2
    - `days = 7300`
    - +365

## Option 2 of 3: We must save the colony!

Button text key: `STH_dreman_event.1.b`

### Effects

- Trigger event [STH_dreman_event.3](https://www.stnewhorizons.org/ai/events/STH_dreman_event.3.md) after 5 days

### Triggers events

- [Save the Colony](https://www.stnewhorizons.org/ai/events/STH_dreman_event.3.md) (`STH_dreman_event.3`)

## Option 3 of 3: Crack the planet to gain the Dilithium.

Button text key: `STH_dreman_event.1.c`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Has **Pacifist** ethic
    - Has **Fanatic Pacifist** ethic

### Effects

- Trigger event [STH_dreman_event.4](https://www.stnewhorizons.org/ai/events/STH_dreman_event.4.md) after 5 days

### Triggers events

- [Crack the Planet](https://www.stnewhorizons.org/ai/events/STH_dreman_event.4.md) (`STH_dreman_event.4`)

## Triggered By (1)

Events that fire this event:

- [`STH_dreman_event.1001`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1001.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Save the Colony](https://www.stnewhorizons.org/ai/events/STH_dreman_event.3.md) (`STH_dreman_event.3`) - from option 2
- [Crack the Planet](https://www.stnewhorizons.org/ai/events/STH_dreman_event.4.md) (`STH_dreman_event.4`) - from option 3

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_dreman_event.1001`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1001.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dreman_event.1001`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1001.md)
- depth 1: [A planet on the edge of destruction](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1.md) (`STH_dreman_event.1`) <- **this event**
- depth 1: [`STH_dreman_event.7`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.7.md)
- depth 2: [Save the Colony](https://www.stnewhorizons.org/ai/events/STH_dreman_event.3.md) (`STH_dreman_event.3`)
- depth 2: [Crack the Planet](https://www.stnewhorizons.org/ai/events/STH_dreman_event.4.md) (`STH_dreman_event.4`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
