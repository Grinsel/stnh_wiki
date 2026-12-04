# Time to set up a demilitarized zone

- **Type:** Event
- **ID:** `STH_galactic_war.40`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.40](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Time to set up a demilitarized zone (text key `STH_galactic_war.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ufp_card_war_1` ([image](https://www.stnewhorizons.org/pictures/ufp_card_war.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Following the border wars with \[From.GetName\] many on the Federation security council are pressing for the declaration of a Demilitarised zone between the Federation and Cardassian Union with both sides seeding their claims to the worlds within the zones.

Whilst this may displease those who live within the region, the lasting peace will secure their safety.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Remember this as target *"car_country"*

## Options (3)

1. Set up a zone for 5 years.
2. Set up a zone for 10 years.
3. Set up a zone for 100 years.

## Option 1 of 3: Set up a zone for 5 years.

Button text key: `STH_galactic_war.40.a`

### Effects

- ***Behind the scenes:***
  - **Target "car country":**
    - Trigger event [STH_galactic_war.42](https://www.stnewhorizons.org/ai/events/STH_galactic_war.42.md) after 14 days (random delay up to 7 days)

### Triggers events

- [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.42.md) (`STH_galactic_war.42`)

## Option 2 of 3: Set up a zone for 10 years.

Button text key: `STH_galactic_war.40.b`

### Effects

- ***Behind the scenes:***
  - **Target "car country":**
    - Trigger event [STH_galactic_war.43](https://www.stnewhorizons.org/ai/events/STH_galactic_war.43.md) after 14 days (random delay up to 7 days)

### Triggers events

- [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.43.md) (`STH_galactic_war.43`)

## Option 3 of 3: Set up a zone for 100 years.

Button text key: `STH_galactic_war.40.c`

### Effects

- ***Behind the scenes:***
  - **Target "car country":**
    - Trigger event [STH_galactic_war.44](https://www.stnewhorizons.org/ai/events/STH_galactic_war.44.md) after 14 days (random delay up to 7 days)

### Triggers events

- [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.44.md) (`STH_galactic_war.44`)

## Triggered By (1)

Events that fire this event:

- [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`) - via option 2 "Surrender those systems."

## Triggers (3)

Events this event fires:

- [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.42.md) (`STH_galactic_war.42`) - from option 1
- [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.43.md) (`STH_galactic_war.43`) - from option 2
- [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.44.md) (`STH_galactic_war.44`) - from option 3

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`)
- depth 1: [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`)
- depth 2: [Time to set up a demilitarized zone](https://www.stnewhorizons.org/ai/events/STH_galactic_war.40.md) (`STH_galactic_war.40`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
