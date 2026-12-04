# The Sound of Thunder

- **Type:** Event
- **ID:** `STH_kelpien_flavour.6`
- **Listed in:** [Events > STH_kelpien_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-kelpien-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.6](https://www.stnewhorizons.org/events.html?namespace=STH_kelpien_flavour&selectedEvent=STH_kelpien_flavour.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kelpien_flavour` (faction: generic, category: misc, 35 events)
- **Title:** The Sound of Thunder (text key `STH_kelpien_flavour.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_kelpien_flavour_events.txt`

## Description

\[root.GetLeaderName\], we have been contacted by our allies the Kelpiens, the Ba'ul are unleashing weapons of mass destruction upon the Kelpien villages, targeting women and children. The Kelpiens are asking for our help to protect the innocent. Our military advisors have suggested a number of approaches to deal with the situation, but recommend sending in our best teams to get the best outcome.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kaminar Kelpien Planet
  - Remember this as target *"kaminarPlanet"*

## Options (5)

1. Send in a team led by a heroic admiral.
2. Send a Tal Shiar operative.
3. Send in a military team.
4. We will send them money.
5. We will not aid them right now.

## Option 1 of 5: Send in a team led by a heroic admiral.

Button text key: `STH_kelpien_flavour.6.a`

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

## Option 2 of 5: Send a Tal Shiar operative.

Button text key: `STH_kelpien_flavour.6.b`

### Shows if

The option is only shown if:

- **The owner:**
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

## Option 3 of 5: Send in a military team.

Button text key: `STH_kelpien_flavour.6.c`

### Effects

- **Enable special project:**
  - Name: The Sound of Thunder
  - Location: Event Target:KaminarPlanet
- Set country flag *"kaminar_civil_war_army"*

### Flags set

`kaminar_civil_war_army`

## Option 4 of 5: We will send them money.

Button text key: `STH_kelpien_flavour.6.d`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 2000
- Has Minerals: Amount: at least 100
- Has Alloys: Amount: at least 400

### Effects

- **The owner:**
  - Gain Energy Credits -2000, Minerals -100, Alloys -400
- Set country flag *"kaminar_civil_war_money"*
- Trigger event [STH_kelpien_flavour.15](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.15.md) after 30 days

### Triggers events

- [The Vahar'ai](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.15.md) (`STH_kelpien_flavour.15`)

### Flags set

`kaminar_civil_war_money`

## Option 5 of 5: We will not aid them right now.

Button text key: `STH_kelpien_flavour.6.e`

### Effects

- Set country flag *"kaminar_civil_war_none"*
- Trigger event [STH_kelpien_flavour.15](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.15.md) after 30 days

### Triggers events

- [The Vahar'ai](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.15.md) (`STH_kelpien_flavour.15`)

### Flags set

`kaminar_civil_war_none`

## Triggered By (1)

Events that fire this event:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.5.md) (`STH_kelpien_flavour.5`) - via option 1 "The Kelpiens."

## Triggers (1)

Events this event fires:

- [The Vahar'ai](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.15.md) (`STH_kelpien_flavour.15`) - from option 4, option 5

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
- depth 17: [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.6.md) (`STH_kelpien_flavour.6`) <- **this event**

## Flags set by this event

`kaminar_civil_war_army`, `kaminar_civil_war_hero`, `kaminar_civil_war_money`, `kaminar_civil_war_none`, `kaminar_civil_war_talshiar`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
