# Symbiosis

- **Type:** Event
- **ID:** `STH_warpcapable.62`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.62](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.62)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Symbiosis (text key `STH_warpcapable.62.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

This is a distress call from T'Jon of the Ornaran Freighter Sanction, we have been damaged by a solar disruption from our Delos, our local star, we are in need of urgent assistance.

We are on an urgent mission to deliver urgent supplies to our homeworld, failure to return the supplies could cost the lives of thousands back home, we need this fix, I mean fixed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ornaran_society"* is set
  - **Create a new leader:**
    - Class: Commander
    - +45 Set Age
    - Name: T'Jon
    - Species: Event Target:OrnaranSpecies
    - +2 Skill
    - **Effect:**
      - Remember this as target *"ornaran_admiral"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Ornara
  - Remember this as target *"planet_ornara"*

## Options (8)

1. You mentioned an urgent mission?
2. Our bioscans show no sign of disease... strange.
3. We will repair your ship.
4. We will repair your ship for a price.
5. One of medical teams will need to look at you first.
6. This is no business of ours.
7. We shall contact Brekka.
8. Not right now.

## Option 1 of 8: You mentioned an urgent mission?

Button text key: `STH_warpcapable.62.a`

### Effects

- **Response text:** Yes, we suffer from a terrible plague that can only be held at by the Felicium shipment we were due to pick up from the Brekkians. Without it our disease will drive us mad with pain before killing us.
- *Dialog only - no gameplay effects*

## Option 2 of 8: Our bioscans show no sign of disease... strange.

Button text key: `STH_warpcapable.62.b`

### Effects

- **Response text:** It does not matter, we must have the drug, help us we beg you!
- *Dialog only - no gameplay effects*

## Option 3 of 8: We will repair your ship.

Button text key: `STH_warpcapable.62.c`

### Requires

The option can only be picked if:

- Has Minerals: Amount: at least 550

### Shows if

The option is only shown if:

- Is Pacifist

### Effects

- Set country flag *"warpcapable_ornaran_start"*
- Large Fixed Minerals Cost: **yes**
- **Enable special project:**
  - Name: Repair damaged Freighter
  - Location: Event Target:Planet Ornara
- **Enable special project:**
  - Name: Repair damaged Freighter
  - Location: Event Target:Planet Ornara
- **Enable special project:**
  - Name: Repair damaged Freighter
  - Location: Event Target:Planet Ornara
- **Enable special project:**
  - Name: Repair damaged Freighter
  - Location: Event Target:Planet Ornara
- **Enable special project:**
  - Name: Repair damaged Freighter
  - Location: Event Target:Planet Ornara

### Flags set

`warpcapable_ornaran_start`

## Option 4 of 8: We will repair your ship for a price.

Button text key: `STH_warpcapable.62.d`

### Requires

The option can only be picked if:

- Has Minerals: Amount: at least 550

### Shows if

The option is only shown if:

- Is not Pacifist

### Effects

- Set country flag *"warpcapable_ornaran_start"*
- Large Fixed Minerals Cost: **yes**
- **Enable special project:**
  - Name: Repair damaged Freighter
  - Location: Event Target:Planet Ornara
- **Enable special project:**
  - Name: Repair damaged Freighter
  - Location: Event Target:Planet Ornara
- **Enable special project:**
  - Name: Repair damaged Freighter
  - Location: Event Target:Planet Ornara
- **Enable special project:**
  - Name: Repair damaged Freighter
  - Location: Event Target:Planet Ornara
- **Enable special project:**
  - Name: Repair damaged Freighter
  - Location: Event Target:Planet Ornara

### Flags set

`warpcapable_ornaran_start`

## Option 5 of 8: One of medical teams will need to look at you first.

Button text key: `STH_warpcapable.62.e`

### Requires

The option can only be picked if:

- Has Cordrazine: Amount: at least 50
- **For any owned leader where:**
  - Is Medical Leader:

### Effects

- Set country flag *"warpcapable_ornaran_start"*
- Gain Cordrazine -50
- **Enable special project:**
  - Name: Investigate mysterious disease
  - Location: Event Target:Planet Ornara
- **Enable special project:**
  - Name: Investigate mysterious disease
  - Location: Event Target:Planet Ornara
- **Enable special project:**
  - Name: Investigate mysterious disease
  - Location: Event Target:Planet Ornara
- **Enable special project:**
  - Name: Investigate mysterious disease
  - Location: Event Target:Planet Ornara

### Flags set

`warpcapable_ornaran_start`

## Option 6 of 8: This is no business of ours.

Button text key: `STH_warpcapable.62.f`

### Effects

- Set country flag *"warpcapable_ornaran_start"*
- Large Fixed Influence Reward: **yes**

### Flags set

`warpcapable_ornaran_start`

## Option 7 of 8: We shall contact Brekka.

Button text key: `STH_warpcapable.62.g`

### Effects

- Set country flag *"warpcapable_ornaran_start"*
- Medium Fixed Influence Cost: **yes**
- Trigger event [STH_warpcapable.63](https://www.stnewhorizons.org/ai/events/STH_warpcapable.63.md) after 2 days

### Triggers events

- [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.63.md) (`STH_warpcapable.63`)

### Flags set

`warpcapable_ornaran_start`

## Option 8 of 8: Not right now.

Button text key: `STH_warpcapable.17.c`

## Triggered By (2)

Events that fire this event:

- [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`) - via option 21 "Answer a distress Call."
- [`STH_warpcapable.69`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.69.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.63.md) (`STH_warpcapable.63`) - from option 7

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 13: [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.62.md) (`STH_warpcapable.62`) <- **this event**

## Flags set by this event

`warpcapable_ornaran_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
