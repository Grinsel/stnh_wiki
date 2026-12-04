# House Turns on the Empire

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.306`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.306](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.306)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** House Turns on the Empire (text key `STH_klingon_mechanics_new.306.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingonShip` ([image](https://www.stnewhorizons.org/pictures/klingonShip.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

Our attempts to turn \[factionCountryBetrayal.GetName\] against the Klingon Empire has been successful, and the relationship between the Great House and its master has been considerably damaged, we must now wait to see if the House is brave enough to openly rebel against the High Command.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"bribe_country"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryBetrayal"* is set
  - Remember this as target *"factionCountryBetrayal"*

## Options (1)

1. The Empire has been weakened.

## Option 1 of 1: The Empire has been weakened.

Button text key: `STH_klingon_mechanics_new.306.a`

### Effects

- **Target "factionCountryBetrayal":**
  - Apply opinion modifier *"opinion_house_loyalty"* towards Target "bribe country"
  - Apply opinion modifier *"opinion_house_betraying_the_empire"* towards Target "klingon empire"
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
    - **30:**
      - **Pick a random country:**
        - **Where:**
          - Country flag *"klingon_empire"* is set
        - Trigger event [STH_klingon_mechanics_new.309](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.309.md) after 1 days
        - Apply opinion modifier *"opinion_house_dishonourable_action"* towards The root scope

### Triggers events

- [Great House willing to betray us](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.309.md) (`STH_klingon_mechanics_new.309`)

## Triggered By (1)

Events that fire this event:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md) (`STH_klingon_mechanics_new.300`) - via option 6 "Convince them to betray the Empire."

## Triggers (1)

Events this event fires:

- [Great House willing to betray us](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.309.md) (`STH_klingon_mechanics_new.309`) - from option 1

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)
- depth 4: [`STH_klingon_mechanics_new.90`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.90.md)
- depth 5: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md) (`STH_klingon_mechanics_new.300`)
- depth 6: [House Turns on the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.306.md) (`STH_klingon_mechanics_new.306`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
