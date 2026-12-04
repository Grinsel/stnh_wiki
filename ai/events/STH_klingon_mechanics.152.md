# STH_klingon_mechanics.152

- **Type:** Event
- **ID:** `STH_klingon_mechanics.152`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.152](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.152)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - Has valid civic: **Great Houses**
- Is Great House Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"houseCountry:@root"* is set
    - Is Great House Country: **yes**
  - Remember this as target *"houseCountry"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - Is Fleet Idle: **yes**
      - The star system exists
    - Remember this as target *"houseFleet"*
    - **The star system:**
      - Remember this as target *"houseFleetSystem"*
- **The owner:**
  - **Random System Within Border:**
    - **Where:**
      - Target "houseFleetSystem" exists
      - Star flag *"houseOwner:@Root"* is set
      - **Any System Planet:**
        - Is a colony
      - **Not:** Is the same as Target "houseFleetSystem"
    - **Random System Planet:**
      - **Where:**
        - Is a colony
      - Remember this as target *"houseFleetTarget"*
- **If the following is true:**
  - Target "houseCountry" exists
  - **Target "houseCountry":**
    - Is at peace
  - Target "houseFleet" exists
  - Target "houseFleetSystem" exists
  - Target "houseFleetTarget" exists
- **Then do:**
  - **Target "houseFleet":**
    - **Queue Actions:**
      - Move To: Event Target:House Fleet Target
      - **Effect:**
        - Id: STH Klingon Mechanics.152.Effect.1
        - Clear Fleet Actions: This
- **Otherwise, if:**
  - Target "houseCountry" exists
  - Target "houseFleet" exists
  - **Target "houseCountry":**
    - Is at war
- **Then do:**
  - **Target "houseFleet":**
    - **Closest System:**
      - +0 Min Steps
      - **Where:**
        - space_owner exists
        - **Space Owner:**
          - Is the same as The root scope -> The owner
        - **For any fleet in system where:**
          - **The owner:**
            - Is at war with Target "houseCountry"
      - **Random Fleet In System:**
        - **Where:**
          - **The owner:**
            - Is at war with Target "houseCountry"
        - Remember this as target *"house_fleet_target"*
    - **Queue Actions:**
      - Move To: Event Target:House Fleet Target
      - **Effect:**
        - Id: STH Klingon Mechanics.152.Effect.2
        - Clear Fleet Actions: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
