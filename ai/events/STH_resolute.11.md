# Ship and Crew Lost

- **Type:** Event
- **ID:** `STH_resolute.11`
- **Listed in:** [Events > STH_resolute](groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.11](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** Ship and Crew Lost (text key `STH_resolute.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_resolute_events.txt`

## Description

What was assumed to be the safest option has failed to save the crew of the \[resolute_rescue_ship.GetName\] as the \[resolute_theat_country.GetName\] fleet was able to catch up with them and quickly overpower them, taking the research and killing the crew.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"resolute_rescue_ship"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"resolute_theat_country"* is set
  - Remember this as target *"resolute_theat_country"*
  - Set global flag *"sth_super_dilithium"*
  - Set country flag *"sth_super_dilithium"*
  - **If the following is true:**
    - **Not:** Has active modifier **Super-Dilithium Drive Integration**
  - **Then do:**
    - Apply modifier **"Super-Dilithium Drive Integration"** for -1 days

## Options (1)

1. This is outrageous.

## Option 1 of 1: This is outrageous.

Button text key: `STH_resolute.11.a`

### Effects

- **The owner:**
  - Apply opinion modifier *"opinion_outraged"* towards Target "resolute theat country"
- Destroy Ship: This

## Triggered By (1)

Events that fire this event:

- [Scientist rescued, hostiles in pursuit!](STH_resolute.10.md) (`STH_resolute.10`) - via option 3 "It is too risky."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Scientist rescued, hostiles in pursuit!](STH_resolute.10.md) (`STH_resolute.10`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Scientist rescued, hostiles in pursuit!](STH_resolute.10.md) (`STH_resolute.10`)
- depth 1: [Ship and Crew Lost](STH_resolute.11.md) (`STH_resolute.11`) <- **this event**
- depth 1: [Ship and Crew Safe](STH_resolute.12.md) (`STH_resolute.12`)
- depth 1: [Minor damage sustained](STH_resolute.13.md) (`STH_resolute.13`)
- depth 1: [Critical damage sustained](STH_resolute.14.md) (`STH_resolute.14`)
- depth 1: [Ship destroyed](STH_resolute.15.md) (`STH_resolute.15`)
- depth 2: [USS Resolute Refit Complete](STH_shipyards.530.md) (`STH_shipyards.530`)
- depth 3: [Incoming Message](STH_resolute.8.md) (`STH_resolute.8`)
- depth 4: [Scientist has een Rescued Successfully](STH_resolute.7.md) (`STH_resolute.7`)
- depth 5: [Incoming Message](STH_resolute.9.md) (`STH_resolute.9`)

## Flags set by this event

`sth_super_dilithium`

---

[Events index](index.md) | [All areas](../index.md)
