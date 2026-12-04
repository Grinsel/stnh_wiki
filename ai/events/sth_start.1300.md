# The classic Birth of the Federation country expansion

- **Type:** Event
- **ID:** `sth_start.1300`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1300](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** The classic Birth of the Federation country expansion (text key `sth_start.1300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start.txt`

## Description

In the original Birth of the Federation game only the Federation, the Klingon Empire, the Romulan Star Empire, the Cardassian Union and the Ferengi Alliance were allowed to expand their territory while the other empires stayed at their home system. Here you can set a similar initial country expansion policy through systems being fully surveyed on or off. The human player country can always expand regardless of this choice

## Options (2)

1. Set only the classic majors to expand.
2. Allow other empires to expand too.

## Option 1 of 2: Set only the classic majors to expand.

Button text key: `sth_start.1300.a`

### Effects

- **For every country:**
  - **If the following is true:**
    - **None of these:**
      - Is player-controlled
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"klingon_empire"* is set
      - Country flag *"cardassian_union"* is set
      - Country flag *"ferengi_alliance"* is set
      - Is Earth Or Ufp Story Empire: **yes**
  - **Then do:**
    - Apply modifier **"BOTF Map Expansion"** for -1 days
  - **If the following is true:**
    - Is AI-controlled
    - **Any one of:**
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"united_federation_of_planets"* is set
      - Country flag *"klingon_empire"* is set
      - Country flag *"cardassian_union"* is set
      - Country flag *"ferengi_alliance"* is set
      - Is Earth Or Ufp Story Empire: **yes**
  - **Then do:**
    - **If the following is true:**
      - Has active modifier **Birth of the Federation map major AI boost**
    - **Then do:**
      - Remove modifier **"Birth of the Federation map major AI boost"**
    - Apply modifier **"Birth of the Federation map major AI boost"** for -1 days
- Set global flag *"sth_birth_of_the_federation_classical_expansion_on"*
- *Log: "Birth_of_the_Federation_only_original_empires expand"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_birth_of_the_federation_classical_expansion_on`

## Option 2 of 2: Allow other empires to expand too.

Button text key: `sth_start.1300.b`

### Effects

- **For every country:**
  - **If the following is true:**
    - Has active modifier **BOTF Map Expansion**
  - **Then do:**
    - Remove modifier **"BOTF Map Expansion"**
  - **If the following is true:**
    - Has active modifier **Birth of the Federation map major AI boost**
  - **Then do:**
    - Remove modifier **"Birth of the Federation map major AI boost"**
  - **If the following is true:**
    - Has active modifier **Birth of the Federation map major AI boost**
  - **Then do:**
    - Remove modifier **"Birth of the Federation map major AI boost"**
  - Remove global flag *"sth_birth_of_the_federation_classical_expansion_on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Triggered By (1)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 36 "Classic Birth of the Federation expansion - OFF", option 37 "Classic Birth of the Federation expansion - ON"

## Triggers (1)

Events this event fires:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - from option 1, option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [The classic Birth of the Federation country expansion](https://www.stnewhorizons.org/ai/events/sth_start.1300.md) (`sth_start.1300`) <- **this event**

## Flags set by this event

`sth_birth_of_the_federation_classical_expansion_on`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
