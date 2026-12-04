# The Sound of Thunder

- **Type:** Event
- **ID:** `STH_kelpien_flavour.50`
- **Listed in:** [Events > STH_kelpien_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-kelpien-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.50](https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kelpien_flavour` (faction: generic, category: misc, 35 events)
- **Title:** The Sound of Thunder (text key `STH_kelpien_flavour.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_kelpien_flavour_events.txt`

## Description

\[root.GetLeaderName\], we have been contacted by the Ba'ul, it looks like the Kelpien's have managed to commandeer a number of attack fighters and heavy weaponry and are now using it against a key Ba'ul stronghold. If it should fall the Kelpiens will have a foothold into Ba'ul space and could neutralise the technological advantage that the Ba'ul have over them. A tactical strike by our best teams could swiftly turn the tide back.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kaminar Kelpien Planet
  - Remember this as target *"kaminarPlanet"*

## Options (5)

1. Send in a team led by a hero.
2. Send in a team led by a hero.
3. Send in a Tal Shiar specialist.
4. A tactical strike from orbit.
5. Offer no help.

## Option 1 of 5: Send in a team led by a hero.

Button text key: `STH_kelpien_flavour.50.a`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Is Heroic Leader: **yes**

### Effects

- **Enable special project:**
  - Name: The Sound of Thunder
  - Location: Event Target:KaminarPlanet
- **Enable special project:**
  - Name: The Sound of Thunder
  - Location: Event Target:KaminarPlanet
- Set country flag *"kaminar_civil_war_hero"*

### Flags set

`kaminar_civil_war_hero`

## Option 2 of 5: Send in a team led by a hero.

Button text key: `STH_kelpien_flavour.50.a`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set
- **For any owned leader where:**
  - Has trait **Tal Shiar Operative**

### Effects

- **Enable special project:**
  - Name: The Sound of Thunder
  - Location: Event Target:KaminarPlanet
- Set country flag *"kaminar_civil_war_talshiar"*

### Flags set

`kaminar_civil_war_talshiar`

## Option 3 of 5: Send in a Tal Shiar specialist.

Button text key: `STH_kelpien_flavour.50.b`

### Effects

- **Enable special project:**
  - Name: The Sound of Thunder
  - Location: Event Target:KaminarPlanet
- Set country flag *"kaminar_civil_war_army"*

### Flags set

`kaminar_civil_war_army`

## Option 4 of 5: A tactical strike from orbit.

Button text key: `STH_kelpien_flavour.50.d`

### Shows if

The option is only shown if:

- **Any one of:**
  - Country flag *"terran_empire"* is set
  - **The owner:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - Medium Fixed Unity Reward: **yes**
- Set country flag *"kaminar_civil_war_money"*
- Trigger event [STH_kelpien_flavour.15](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.15.md) after 30 days
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kaminar Kelpien Planet
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
  - +10 Add Planet Devastation

### Triggers events

- [The Vahar'ai](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.15.md) (`STH_kelpien_flavour.15`)

### Flags set

`kaminar_civil_war_money`

## Option 5 of 5: Offer no help.

Button text key: `STH_kelpien_flavour.50.e`

### Effects

- Set country flag *"kaminar_civil_war_none"*
- Trigger event [STH_kelpien_flavour.54](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.54.md) after 30 days

### Triggers events

- [The Vahar'ai](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.54.md) (`STH_kelpien_flavour.54`)

### Flags set

`kaminar_civil_war_none`

## Triggered By (1)

Events that fire this event:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.5.md) (`STH_kelpien_flavour.5`) - via option 2 "The Ba'ul."

## Triggers (2)

Events this event fires:

- [The Vahar'ai](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.15.md) (`STH_kelpien_flavour.15`) - from option 4
- [The Vahar'ai](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.54.md) (`STH_kelpien_flavour.54`) - from option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 17.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)
- depth 11: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`)
- depth 12: [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`)
- depth 13: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.2.md) (`STH_kelpien_flavour.2`)
- depth 14: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.3.md) (`STH_kelpien_flavour.3`)
- depth 15: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.4.md) (`STH_kelpien_flavour.4`)
- depth 16: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.5.md) (`STH_kelpien_flavour.5`)
- depth 17: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.50.md) (`STH_kelpien_flavour.50`) <- **this event**

## Flags set by this event

`kaminar_civil_war_army`, `kaminar_civil_war_hero`, `kaminar_civil_war_money`, `kaminar_civil_war_none`, `kaminar_civil_war_talshiar`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
