# Attackers Flee

- **Type:** Event
- **ID:** `STH_andromeda.2`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.2](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Attackers Flee (text key `STH_andromeda.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_marsAttack3` ([image](https://www.stnewhorizons.org/pictures/marsAttack3.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

As the fleet enters orbit of \[andromeda_pre_planet_1.GetName\] the devastation can be seen by all. Vast regions of the planet's surface reduced to charred debris and the casulty reports make concerning reading.

More worrying is that the attackers fled the scene before they could be ID.

Whomever poccesses this much firepower and speed is a considerable threat. Our scientists recommend we remain in orbit to look for any clues on who might be behind this attack, whilst our military commanders recommend suring up our defences.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set STH Andromeda Stage 1: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Andromeda Pre Planet 1
  - Remember this as target *"andromeda_pre_planet_1"*
  - Remove modifier **"This Planet Burns"**

## Options (2)

1. Study the attack.
2. Return the fleets to patrol.

## Option 1 of 2: Study the attack.

Button text key: `STH_andromeda.2.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_andromeda.3](https://www.stnewhorizons.org/ai/events/STH_andromeda.3.md) after 30 days (random delay up to 10 days)
  - Trigger event [STH_andromeda.4](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) after 90 days (random delay up to 10 days)

### Triggers events

- [Clues found](https://www.stnewhorizons.org/ai/events/STH_andromeda.3.md) (`STH_andromeda.3`)
- [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)

## Option 2 of 2: Return the fleets to patrol.

Button text key: `STH_andromeda.2.b`

### Effects

- Small Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Investigate another planet under siege
  - Location: Event Target:Andromeda Pre Planet 1

## Triggers (2)

Events this event fires:

- [Clues found](https://www.stnewhorizons.org/ai/events/STH_andromeda.3.md) (`STH_andromeda.3`) - from option 1
- [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`) <- **this event**
- depth 1: [Clues found](https://www.stnewhorizons.org/ai/events/STH_andromeda.3.md) (`STH_andromeda.3`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [\[andromeda_pre_planet_3.GetName\] under attack](https://www.stnewhorizons.org/ai/events/STH_andromeda.5.md) (`STH_andromeda.5`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 2: [Incoming hail from Starfleet](https://www.stnewhorizons.org/ai/events/STH_andromeda.9.md) (`STH_andromeda.9`)
- depth 3: [`STH_andromeda.2000`](https://www.stnewhorizons.org/ai/events/STH_andromeda.2000.md)
- depth 3: [There is another ship entering the battle](https://www.stnewhorizons.org/ai/events/STH_andromeda.6.md) (`STH_andromeda.6`)
- depth 3: [Future Starfleet base set up](https://www.stnewhorizons.org/ai/events/STH_andromeda.10.md) (`STH_andromeda.10`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 3: [`STH_andromeda.9999`](https://www.stnewhorizons.org/ai/events/STH_andromeda.9999.md)
- depth 4: [`STH_andromeda.1003`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1003.md)
- depth 4: [`STH_andromeda.1006`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1006.md)
- depth 4: [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1007.md) (`STH_andromeda.1007`)
- depth 4: [Galactic Power Surge](https://www.stnewhorizons.org/ai/events/STH_andromeda.1008.md) (`STH_andromeda.1008`)
- depth 4: [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md)
- depth 4: [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md)
- depth 5: [Intercepted Transmission](https://www.stnewhorizons.org/ai/events/STH_andromeda.1010.md) (`STH_andromeda.1010`)
- depth 5: [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1009.md) (`STH_andromeda.1009`)
- depth 5: [`STH_andromeda.1265`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md)
- depth 5: [`STH_andromeda.1266`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1266.md)
- depth 3: [Invaders Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_andromeda.7.md) (`STH_andromeda.7`)
- depth 5: [`STH_andromeda.1100`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1100.md)
- depth 5: [`STH_andromeda.1200`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1200.md)
- depth 5: [`STH_andromeda.1301`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md)
- depth 6: [`STH_andromeda.1267`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1267.md)
- depth 6: [`STH_andromeda.1103`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1103.md)
- depth 6: [`STH_andromeda.1106`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1106.md)
- depth 6: [A second portal](https://www.stnewhorizons.org/ai/events/STH_andromeda.1110.md) (`STH_andromeda.1110`)
- depth 6: [`STH_andromeda.1203`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1203.md)
- depth 6: [`STH_andromeda.1206`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1206.md)
- depth 6: [Third Portal](https://www.stnewhorizons.org/ai/events/STH_andromeda.1210.md) (`STH_andromeda.1210`)
- depth 6: [`STH_andromeda.1300`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1300.md)
- depth 6: [`STH_andromeda.1310`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1310.md)
- depth 7: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_andromeda.1211.md) (`STH_andromeda.1211`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
