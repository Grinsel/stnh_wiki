# Voth City Ship

- **Type:** Megastructure
- **ID:** `STH_voth_city_ship_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_voth_city_ship_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_voth_city_ship_0)

## Description

The Voth City Ships are generational crafts housing multiple generations of the Voth.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 900 days
- **Construction entity:** `voth_01_orbital_habitat_entity`
- **Upgrade From:** none in the data
- **File:** `STH_voth_city_ship.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +10000 Minerals
  - +10000 Food
  - +1000 Trained Officers
  - +700 Unity
  - +8500 Energy Credits
  - +6500 Alloys

## Potential (when it appears as an option)

- Is player-controlled
- Country flag *"voth_theocracy"* is set
- **Not:** Country flag *"voth_theocracy_nomad"* is set

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"builderCountry"*
- Set star flag *"voth_city_ship_built"*
- **FromFrom -> Planet:**
  - **If the following is true:**
    - Is Voth Ark Or City Ship: **yes**
  - **Then do:**
    - Transfer ownership to: The source
    - **Create Pop Group:**
      - Species: From.Species
  - **Otherwise:**
    - Change Pc: City Ship
    - **Set Planet Entity:**
      - Entity: Orbital Habitat Entity
      - Graphical Culture: Voth 01
    - **Set Surveyed:**
      - Surveyed: **yes**
      - Surveyor: FROM
    - **Repeat while:**
      - **Where:**
        - Planet Size: more than 8
      - -1 Change Planet Size
    - **Repeat while:**
      - **Where:**
        - Planet Size: fewer than 8
      - +1 Change Planet Size
    - **Create Colony:**
      - Owner: Event Target:BuilderCountry
      - Species: Event Target:BuilderCountry
      - Ethos: Owner
    - **Create Pop Group:**
      - Species: Event Target:BuilderCountry
      - `size = 500`
    - Set Carrier Flag: Megastructure
    - Set Carrier Flag: Habitat
    - Clear Deposits: **yes**
    - **Randomly choose one of:**
      - **25:**
        - Add deposit: **Volatile Deposits**
      - **25:**
        - Add deposit: **Fissionable Deposits**
      - **25:**
        - Add deposit: **Metallic Deposits**
      - **25:**
        - Add deposit: **Gemstone Veins**
      - **25:**
        - Add deposit: **Cavern Network**
      - **10:**
        - Add deposit: **Hollow Pockets**
      - **25:**
        - Add deposit: **Ice Field**
      - **1:**
        - Add deposit: **Dilithium Caverns**
      - **5:**
        - Add deposit: **Heavy Water Pockets**
      - **100:**
        - Add deposit: **Regolith Fields**
      - **25:**
        - Add deposit: **Crystalline Anomaly**
    - **Randomly choose one of:**
      - **25:**
        - Add deposit: **Volatile Deposits**
      - **25:**
        - Add deposit: **Fissionable Deposits**
      - **25:**
        - Add deposit: **Metallic Deposits**
      - **25:**
        - Add deposit: **Gemstone Veins**
      - **25:**
        - Add deposit: **Cavern Network**
      - **10:**
        - Add deposit: **Hollow Pockets**
      - **25:**
        - Add deposit: **Ice Field**
      - **1:**
        - Add deposit: **Dilithium Caverns**
      - **5:**
        - Add deposit: **Heavy Water Pockets**
      - **100:**
        - Add deposit: **Regolith Fields**
      - **25:**
        - Add deposit: **Crystalline Anomaly**
    - **Randomly choose one of:**
      - **25:**
        - Add deposit: **Volatile Deposits**
      - **25:**
        - Add deposit: **Fissionable Deposits**
      - **25:**
        - Add deposit: **Metallic Deposits**
      - **25:**
        - Add deposit: **Gemstone Veins**
      - **25:**
        - Add deposit: **Cavern Network**
      - **10:**
        - Add deposit: **Hollow Pockets**
      - **25:**
        - Add deposit: **Ice Field**
      - **1:**
        - Add deposit: **Dilithium Caverns**
      - **5:**
        - Add deposit: **Heavy Water Pockets**
      - **100:**
        - Add deposit: **Regolith Fields**
      - **25:**
        - Add deposit: **Crystalline Anomaly**
    - **Randomly choose one of:**
      - **25:**
        - Add deposit: **Volatile Deposits**
      - **25:**
        - Add deposit: **Fissionable Deposits**
      - **25:**
        - Add deposit: **Metallic Deposits**
      - **25:**
        - Add deposit: **Gemstone Veins**
      - **25:**
        - Add deposit: **Cavern Network**
      - **10:**
        - Add deposit: **Hollow Pockets**
      - **25:**
        - Add deposit: **Ice Field**
      - **1:**
        - Add deposit: **Dilithium Caverns**
      - **5:**
        - Add deposit: **Heavy Water Pockets**
      - **100:**
        - Add deposit: **Regolith Fields**
      - **25:**
        - Add deposit: **Crystalline Anomaly**
- Remove Megastructure: Fromfrom

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `voth_city_ship_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
