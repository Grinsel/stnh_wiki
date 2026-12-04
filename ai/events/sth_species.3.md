# sth_species.3

- **Type:** Event
- **ID:** `sth_species.3`
- **Listed in:** [Events > sth_species](https://www.stnewhorizons.org/ai/events/groups/sth-species.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_species&selectedEvent=sth_species.3](https://www.stnewhorizons.org/events.html?namespace=sth_species&selectedEvent=sth_species.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_species` (faction: generic, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_species_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Is AI-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"cardassian_union"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"cardpecies"*
  - **If the following is true:**
    - Target "cardpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:Cardpecies
    - **Target "cardpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Cardassian Union
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"garidian_republic"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"garidSpecies"*
  - **If the following is true:**
    - Target "garidSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:GaridSpecies
    - **Target "garidSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Garidian Republic
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"undine_vanguard"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Non-humanoid**
    - Remember this as target *"undSpecies"*
  - **If the following is true:**
    - Target "undSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:UndSpecies
    - **Target "undSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Undine Vanguard
        - Type: Designated Unit
- **If the following is true:**
  - Country flag *"hirogen_hunters"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"hirSpecies"*
  - **If the following is true:**
    - Target "hirSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:HirSpecies
    - **Target "hirSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Hirogen Hunters
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"qomar_planetary_alliance"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"qopecies"*
  - **If the following is true:**
    - Target "qopecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:Qopecies
    - **Target "qopecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Qomar Planetary Alliance
        - Type: Designated Unit
- **If the following is true:**
  - Country flag *"kinshaya_holy_order"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"kinSpecies"*
  - **If the following is true:**
    - Target "kinSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:KinSpecies
    - **Target "kinSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:KinshayaHolyOrder
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"edosian_commission"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"edosSpecies"*
  - **If the following is true:**
    - Target "edosSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:EdosSpecies
    - **Target "edosSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Edosian Commission
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"selay_clutches"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Reptilian**
    - Remember this as target *"selSpecies"*
  - **If the following is true:**
    - Target "selSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:SelSpecies
    - **Target "selSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Selay Clutches
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"lissepian_parliaments"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"lisSpecies"*
  - **If the following is true:**
    - Target "lisSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:LisSpecies
    - **Target "lisSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Lissepian Parliaments
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"valerian_freeholds"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"valeSpecies"*
  - **If the following is true:**
    - Target "valeSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:ValeSpecies
    - **Target "valeSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Valerian Freeholds
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"sheliak_corporate"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Silicoid**
    - Remember this as target *"sheSpecies"*
  - **If the following is true:**
    - Target "sheSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:SheSpecies
    - **Target "sheSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Sheliak Corporate
        - Type: Full Citizenship
- **If the following is true:**
  - Country flag *"trogoran_empire"* is set
  - Is AI-controlled
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Remember this as target *"troSpecies"*
  - **If the following is true:**
    - Target "troSpecies" exists
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:TroSpecies
    - **Target "troSpecies":**
      - **Set Citizenship Type:**
        - Empire: Event Target:Trogoran Empire
        - Type: Full Citizenship

## Triggered By (2)

Events that fire this event:

- [`sth_species.1`](https://www.stnewhorizons.org/ai/events/sth_species.1.md) - via its own effects (not a specific option)
- [`sth_species.999`](https://www.stnewhorizons.org/ai/events/sth_species.999.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_species.1`](https://www.stnewhorizons.org/ai/events/sth_species.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_species.1`](https://www.stnewhorizons.org/ai/events/sth_species.1.md)
- depth 1: [`sth_species.2`](https://www.stnewhorizons.org/ai/events/sth_species.2.md)
- depth 1: [`sth_species.3`](https://www.stnewhorizons.org/ai/events/sth_species.3.md) <- **this event**
- depth 1: [`sth_species.4`](https://www.stnewhorizons.org/ai/events/sth_species.4.md)
- depth 1: [`sth_species.5`](https://www.stnewhorizons.org/ai/events/sth_species.5.md)
- depth 1: [`sth_species.6`](https://www.stnewhorizons.org/ai/events/sth_species.6.md)
- depth 1: [`sth_species.7`](https://www.stnewhorizons.org/ai/events/sth_species.7.md)
- depth 1: [`sth_species.8`](https://www.stnewhorizons.org/ai/events/sth_species.8.md)
- depth 1: [`sth_species.9`](https://www.stnewhorizons.org/ai/events/sth_species.9.md)
- depth 2: [`sth_species.999`](https://www.stnewhorizons.org/ai/events/sth_species.999.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
