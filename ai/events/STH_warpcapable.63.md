# Symbiosis

- **Type:** Event
- **ID:** `STH_warpcapable.63`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.63](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.63)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Symbiosis (text key `STH_warpcapable.63.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

Hello \[ROOT.GetRulerName\] you have reached the Brekkian Alliance, we believe you have received a communication from a freighter bound for Brekka.

We are afraid that until we receive our payment the shipment of Felicium remains with us... I am sure you understand that this is basic business sense?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Ornara
  - Remember this as target *"planet_ornara"*

## Options (6)

1. This sounds like a drug deal to us.
2. You are dispicable.
3. You have a wise business mind.
4. We will help the Ornarans.
5. The Ornarans are attempting to take the Felicium without paying!
6. Close communication channels.

## Option 1 of 6: This sounds like a drug deal to us.

Button text key: `STH_warpcapable.63.a`

### Effects

- **Response text:** Yes, we suffer from a terrible plague that can only be held at by the Felicium shipment we were due to pick up from the Brekkians. Without it our disease will drive us mad with pain before killing us.
- *Dialog only - no gameplay effects*

## Option 2 of 6: You are dispicable.

Button text key: `STH_warpcapable.63.b`

### Effects

- **Response text:** Mind your own business and stay out of our way!
- *Dialog only - no gameplay effects*
- Set country flag *"STH_warpcapable63_crit"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"brekkian_alliance"* is set
  - Apply opinion modifier *"opinion_insult"* towards The root scope
  - **Add Casus Belli:**
    - Type: Cb Revenge
    - Who: Root
    - `days = 600`
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
    - **40:**
      - **Pick a random country:**
        - **Where:**
          - Country flag *"brekkian_alliance"* is set
        - **Declare War:**
          - **Target:** root
          - Attacker War Goal: Wg Revenge

### Flags set

`STH_warpcapable63_crit`

## Option 3 of 6: You have a wise business mind.

Button text key: `STH_warpcapable.63.c`

### Effects

- *Dialog only - no gameplay effects*
- Set country flag *"STH_warpcapable63_praise"*
- **Response text:** We appreciate a compliment from a fellow entrepreneur.
- **Pick a random country:**
  - **Where:**
    - Country flag *"brekkian_alliance"* is set
  - Apply opinion modifier *"opinion_medium_boost"* towards The root scope

### Flags set

`STH_warpcapable63_praise`

## Option 4 of 6: We will help the Ornarans.

Button text key: `STH_warpcapable.63.d`

### Requires

The option can only be picked if:

- Has Cordrazine: Amount: at least 50

### Effects

- Set country flag *"warpcapable_ornaran_start"*
- Gain Cordrazine -50
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"brekkian_alliance"* is set
    - **Set Closed Borders:**
      - Who: ROOT
      - Status: **no**
      - +450 Forced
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

## Option 5 of 6: The Ornarans are attempting to take the Felicium without paying!

Button text key: `STH_warpcapable.63.e`

### Effects

- Gain Cordrazine +50, Latinum +100
- **Response text:** We appreciate a compliment from a fellow entrepreneur.
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Ornara
  - **The owner:**
    - Become hostile towards Target "brekkian alliance"
  - **Create a new army:**
    - Name: Ornaran Defense Force 1
    - Owner: Event Target:Ornaran Society
    - Species: Event Target:OrnaranSpecies
    - Type: Defense Army
  - **Create a new army:**
    - Name: Ornaran Defense Force 2
    - Owner: Event Target:Ornaran Society
    - Species: Event Target:OrnaranSpecies
    - Type: Defense Army
  - **Create a new army:**
    - Name: Brekkian Assault Force 1
    - Owner: Event Target:Brekkian Alliance
    - Species: Event Target:BrekkianSpecies
    - Type: Assault Army
  - **Create a new army:**
    - Name: Brekkian Assault Force 2
    - Owner: Event Target:Brekkian Alliance
    - Species: Event Target:BrekkianSpecies
    - Type: Assault Army
  - **Create a new army:**
    - Name: Brekkian Assault Force 3
    - Owner: Event Target:Brekkian Alliance
    - Species: Event Target:BrekkianSpecies
    - Type: Assault Army
  - **Create a new army:**
    - Name: Brekkian Assault Force 4
    - Owner: Event Target:Brekkian Alliance
    - Species: Event Target:BrekkianSpecies
    - Type: Assault Army

## Option 6 of 6: Close communication channels.

Button text key: `STH_warpcapable.63.f`

### Requires

The option can only be picked if:

- Country flag *"STH_warpcapable63_praise"* is set OR Country flag *"STH_warpcapable63_crit"* is set

## Triggered By (1)

Events that fire this event:

- [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.62.md) (`STH_warpcapable.62`) - via option 7 "We shall contact Brekka."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 13: [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.62.md) (`STH_warpcapable.62`)
- depth 14: [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.63.md) (`STH_warpcapable.63`) <- **this event**

## Flags set by this event

`STH_warpcapable63_crit`, `STH_warpcapable63_praise`, `warpcapable_ornaran_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
