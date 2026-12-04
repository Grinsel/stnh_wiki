# \[andromeda_pre_planet_2.GetName\] destroyed by attackers

- **Type:** Event
- **ID:** `STH_andromeda.4`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.4](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** \[andromeda_pre_planet_2.GetName\] destroyed by attackers (text key `STH_andromeda.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_marsAttack3` ([image](https://www.stnewhorizons.org/pictures/marsAttack3.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

All outbound communication from \[andromeda_pre_planet_2.GetName\] have stopped and planetary comm networks have gone offline. It appears our mysterious attackers have struck again with catastrophic impact, reducing \[andromeda_pre_planet_2.GetName\] to a shattered ruin of the world it once was. This is a clear act of war against \[root.GetName\] and must not go unanswered.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Andromeda Pre Planet 1
      - **The planet:**
        - Has Carrier Flag: Planet Bajor
      - **The planet:**
        - Has Carrier Flag: Planet Coppelius
      - **The planet:**
        - Has Carrier Flag: Planet Iconia
      - **The planet:**
        - Has Carrier Flag: Planet Trill
  - Remember this as target *"andromeda_pre_planet_2"*
  - **The planet:**
    - Set Carrier Flag: Andromeda Pre Planet 2
  - Change Pc: Broken Planet

## Options (1)

1. Devastating loss.

## Option 1 of 1: Devastating loss.

Button text key: `STH_andromeda.4.a`

### Effects

- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - Trigger event [STH_andromeda.8](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) after 5 days
- **If the following is true:**
  - **Not:** Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - Trigger event [STH_andromeda.9](https://www.stnewhorizons.org/ai/events/STH_andromeda.9.md) after 5 days

### Triggers events

- [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- [Incoming hail from Starfleet](https://www.stnewhorizons.org/ai/events/STH_andromeda.9.md) (`STH_andromeda.9`)

## Triggered By (1)

Events that fire this event:

- [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`) - via option 1 "Study the attack."

## Triggers (2)

Events this event fires:

- [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`) - from option 1
- [Incoming hail from Starfleet](https://www.stnewhorizons.org/ai/events/STH_andromeda.9.md) (`STH_andromeda.9`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
