# sth_species.2

- **Type:** Event
- **ID:** `sth_species.2`
- **Listed in:** [Events > sth_species](https://www.stnewhorizons.org/ai/events/groups/sth-species.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_species&selectedEvent=sth_species.2](https://www.stnewhorizons.org/events.html?namespace=sth_species&selectedEvent=sth_species.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_species` (faction: generic, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_species_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"romulan_star_empire"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"RomSpecies"*
  - **If the following is true:**
    - Target "RomSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:RomSpecies
    - **Target "RomSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Romulan Star Empire
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"klingon_empire"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"klingSpecies"*
  - **If the following is true:**
    - Target "klingSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:KlingSpecies
    - **Target "klingSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Klingon Empire
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"united_earth"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"feddSpecies"*
  - **If the following is true:**
    - Target "feddSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:FeddSpecies
    - **Target "feddSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:United Earth
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"ferengi_alliance"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"ferengSpecies"*
  - **If the following is true:**
    - Target "ferengSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:FerengSpecies
    - **Target "ferengSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Ferengi Alliance
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"the_borg_collective"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Cybernetic**
    - Remember this as target *"borgieSpecies"*
  - **If the following is true:**
    - Target "borgieSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:BorgieSpecies
- **If the following is true:**
  - Country flag *"kessok_heliolatry"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Siliconoid**
    - Remember this as target *"kesSpecies"*
  - **If the following is true:**
    - Target "kesSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:KesSpecies
    - **Target "kesSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Kessok Heliolatry
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"denobulan_unity"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"denSpecies"*
  - **If the following is true:**
    - Target "denSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:DenSpecies
    - **Target "denSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Denobulan Unity
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"tamarian_unity"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"tamSpecies"*
  - **If the following is true:**
    - Target "tamSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:TamSpecies
    - **Target "tamSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Tamarian Unity
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"united_congress_of_banea"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"banSpecies"*
  - **If the following is true:**
    - Target "banSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:BanSpecies
    - **Target "banSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:United Congress Of Banea
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"vau_nakat_order"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"vauSpecies"*
  - **If the following is true:**
    - Target "vauSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:VauSpecies
    - **Target "vauSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Vau Nakat Order
        - Type: Full Citizenship

## Triggered By (2)

Events that fire this event:

- [`sth_species.1`](https://www.stnewhorizons.org/ai/events/sth_species.1.md) - via its own effects (not a specific option)
- [`sth_species.999`](https://www.stnewhorizons.org/ai/events/sth_species.999.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_species.1`](https://www.stnewhorizons.org/ai/events/sth_species.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_species.1`](https://www.stnewhorizons.org/ai/events/sth_species.1.md)
- depth 1: [`sth_species.2`](https://www.stnewhorizons.org/ai/events/sth_species.2.md) <- **this event**
- depth 1: [`sth_species.3`](https://www.stnewhorizons.org/ai/events/sth_species.3.md)
- depth 1: [`sth_species.4`](https://www.stnewhorizons.org/ai/events/sth_species.4.md)
- depth 1: [`sth_species.5`](https://www.stnewhorizons.org/ai/events/sth_species.5.md)
- depth 1: [`sth_species.6`](https://www.stnewhorizons.org/ai/events/sth_species.6.md)
- depth 1: [`sth_species.7`](https://www.stnewhorizons.org/ai/events/sth_species.7.md)
- depth 1: [`sth_species.8`](https://www.stnewhorizons.org/ai/events/sth_species.8.md)
- depth 1: [`sth_species.9`](https://www.stnewhorizons.org/ai/events/sth_species.9.md)
- depth 2: [`sth_species.999`](https://www.stnewhorizons.org/ai/events/sth_species.999.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
