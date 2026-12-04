# Gas Giant Transmission

- **Type:** Event
- **ID:** `STH_hero_test.156`
- **Listed in:** [Events > STH_hero_test](https://www.stnewhorizons.org/ai/events/groups/sth-hero-test.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_test&selectedEvent=STH_hero_test.156](https://www.stnewhorizons.org/events.html?namespace=STH_hero_test&selectedEvent=STH_hero_test.156)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_test` (faction: generic, category: misc, 175 events)
- **Title:** Gas Giant Transmission (text key `anomaly.5003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `STH_hero_test.txt`

## Description

Finally! Well met, spacefarer! We are the Dathnak, and the planet you are orbiting is Tollok Rong - our ancestral home. It is always riveting to meet a solid, even if our last encounter with your kind was somewhat... problematic.

You have no doubt detected the radiation surges coming from our atmosphere. Tollok Rong is dying, and our species will perish unless we find a new home. We have identified a planet that would suit our physiology, but we have no means to get there. Sadly, our non-corporeal nature means we don't have much in the way of industry or technology. Will you help us?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Sulu
  - Gender: Male
  - +35 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Fleet Logistician
    - Trait: Squadron Leader
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"shaggo"*
    - Change Leader Portrait: Laan Noonien Singh (Old)
    - Set leader flag *"fixPortrait"*
    - Change Background Job: Starfleet Pilot
    - Remember this as target *"charLaanNoonien_old"*

## Options (2)

1. Return
2. OK

## Option 1 of 2: Return

Button text key: `return`

### Effects

- Trigger event [STH_hero_test.1](https://www.stnewhorizons.org/ai/events/STH_hero_test.1.md)

### Triggers events

- [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.1.md) (`STH_hero_test.1`)

## Option 2 of 2: OK

Button text key: `OK`

## Triggers (1)

Events this event fires:

- [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.1.md) (`STH_hero_test.1`) - from option 1

## Event Chain

Part of a chain of 175 events linked by triggering. Chain start: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.10.md) (`STH_hero_test.10`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.10.md) (`STH_hero_test.10`)
- depth 1: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.1.md) (`STH_hero_test.1`)
- depth 2: [Gas Giant Transmission](https://www.stnewhorizons.org/ai/events/STH_hero_test.156.md) (`STH_hero_test.156`) <- **this event**

## Flags set by this event

`fixPortrait`, `shaggo`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
