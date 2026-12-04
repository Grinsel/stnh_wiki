# Hunter's Lodge

- **Type:** Megastructure
- **ID:** `STH_hunters_lodge_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_hunters_lodge_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_hunters_lodge_0)

## Description

Hunter's Lodges serve as way stations for Hirogen between hunts.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 950 days
- **Construction entity:** `hirogen_01_orbital_habitat_entity`
- **Upgrade From:** none in the data
- **File:** `STH_hunters_lodge.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +500 Minerals
  - +200 Alloys
  - +300 Supplies
  - +400 Food
  - +500 Trained Officers
  - +50 Unity

## Potential (when it appears as an option)

- Country flag *"hirogen_hunters"* is set
- **Not:** Country flag *"hirogen_hunters_lodge_cooldown"* is set

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **The star system:**
  - **None of these:**
    - **Any System Planet:**
      - Is Artificial Planet: **yes**

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"builderCountry"*
  - **If the following is true:**
    - Is Tng Era: **no**
    - Is AI-controlled
    - Years passed: more than 150
  - **Then do:**
    - Set country flag *"hirogen_hunters_lodge_cooldown"* (10 years)
- Set star flag *"lodge_built"*
- **FromFrom -> Planet:**
  - **If the following is true:**
    - Has Orbital Station: **yes**
  - **Then do:**
    - **Spaceport:**
      - Dismantle: **yes**
  - **If the following is true:**
    - Planet class is **Hunter's Lodge**
  - **Then do:**
    - Transfer ownership to: The source
    - **Create Pop Group:**
      - Species: From.Species
  - **Otherwise:**
    - Change Pc: Hunter's Lodge
    - **Set Planet Entity:**
      - Entity: Orbital Habitat Entity
      - Graphical Culture: Hirogen 01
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
      - `size = 100`
    - **Rename:**
      - Key: \[ROOT.GetName\] Hunter's Lodge
      - Variable String: \[ROOT.GetName\]
    - Set Carrier Flag: Megastructure
    - Set Carrier Flag: Habitat
    - Clear Deposits: **yes**
    - **If the following is true:**
      - Planet class is **Class D (Crystalline Asteroid)**
    - **Then do:**
      - **Repeat while:**
        - `count = 4`
        - **Randomly choose one of:**
          - **25:**
            - Add deposit: **Volatile Deposits**
          - **10:**
            - Add deposit: **Fissionable Deposits**
          - **50:**
            - Add deposit: **Metallic Deposits**
          - **50:**
            - Add deposit: **Gemstone Veins**
          - **25:**
            - Add deposit: **Cavern Network**
          - **10:**
            - Add deposit: **Hollow Pockets**
          - **5:**
            - Add deposit: **Ice Field**
          - **25:**
            - Add deposit: **Dilithium Caverns**
          - **5:**
            - Add deposit: **Heavy Water Pockets**
          - **25:**
            - Add deposit: **Regolith Fields**
          - **25:**
            - Add deposit: **Crystalline Anomaly**
    - **Otherwise:**
      - **Repeat while:**
        - `count = 4`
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

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `hirogen_hunters_lodge_cooldown`
- `lodge_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
