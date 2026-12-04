# STH_lembatta.205

- **Type:** Event
- **ID:** `STH_lembatta.205`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.205](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_lembatta_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **For any country where:**
      - Country flag *"lembatta_renao_country"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Onferin
    - Remember this globally as target *"lembatta_onferin_planet"*
    - Change Pc: Class M-O (Temperate)
    - **Create a new species:**
      - Name: Renao
      - Plural: Renaos
      - Class: Humanoid
      - Portrait:
      - Homeworld: THIS
      - Namelist: Renao
      - **Traits:**
        - Trait: Random Traits
        - Trait: Organic
        - Trait: Intelligent
        - Ideal Planet Class: Class M-O (Temperate)
      - **Effect:**
        - Remember this globally as target *"lembatta_renao_species"*
        - Set species flag *"organic_species"*
    - **Last Created Species:**
      - Remember this globally as target *"lembatta_renao_species"*
    - **Create a new country:**
      - Name: NAME Lembatta Renao
      - Adjective: Renao
      - Ship Prefix: RCSC
      - Type: Fail text
      - Authority: Oligarchic
      - **Civics:**
        - Civic: Functional Architecture
        - Civic: Environmentalist
      - Origin: Habitual Origins
      - Name List: Renao
      - **Ethos:**
        - Ethic: Spiritualist
        - Ethic: Xenophile
      - Species: Event Target:Lembatta Renao Species
      - **Flag:**
        - **Icon:**
          - Category: Zoological
          - File: Flag Zoological 15.Dds
        - **Background:**
          - Category: Backgrounds
          - File: Horizontal Stripe.Dds
        - **Colors:**
          - orange
          - dark_blue
          - null
          - null
      - **Effect:**
        - Set Graphical Culture: Generic 03
        - Set City Graphical Culture: Generic 03
        - Set country flag *"lembatta_renao_country"*
        - Set country flag *"renao_concordium"*
        - Remember this globally as target *"lembatta_renao_country"*
        - Remember this globally as target *"renao_concordium"*
        - Set Starting Resources: **yes**
        - **Copy Techs From:**
          - **Target:** root
        - **If the following is true:**
          - **The root scope:**
            - Country flag *"lembatta_resolution_quarantine"* is set OR Country flag *"lembatta_resolution_archive"* is set
        - **Then do:**
          - **Set Subject Of:**
            - Who: Root
            - Preset: Protectorate
          - Set country flag *"lembatta_renao_protectorate"*
    - **Create Colony:**
      - Owner: Last Created Country
      - Species: Event Target:Lembatta Renao Species
    - Set Capital: **yes**
    - **The star system:**
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: last_created_country
          - **If the following is true:**
            - Has Starbase Size: Outpost
          - **Then do:**
            - Set starbase size: **Starbase (Level I)**
            - **Set starbase module:**
              - +1 Slot
              - Module: Shipyard
            - **Set starbase module:**
              - +2 Slot
              - Module: Shipyard
          - **Otherwise, if:**
            - **Not:** Has Starbase Module: Shipyard
          - **Then do:**
            - **Set starbase module:**
              - +1 Slot
              - Module: Shipyard
      - **Otherwise:**
        - **Create Starbase:**
          - Size: Starbase (Level I)
          - Owner: Last Created Country
          - Module: Shipyard
          - Building: Crew Quarters
      - **If the following is true:**
        - starbase exists
        - **The root scope:**
          - Country flag *"lembatta_resolution_quarantine"* is set OR Country flag *"lembatta_resolution_archive"* is set
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: The root scope
        - Remove star flag *"lembatta_cluster"*
    - **Generate Starting Pops:**
      - +1800 Pops Species 1
      - Pops Ethic 1: Spiritualist
    - Build: **Administration Complex**
    - Build: **Regional Academy**
    - Build: **Alloy Foundries**
    - **The newly created country:**
      - Generate Minor Empire Start Fleets: **yes**
      - **For every owned planet:**
        - Create Correct Spaceport: **yes**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Lembatta Onferin
  - Remember this globally as target *"lembatta_onferin_planet"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"renao_concordium"* is set
  - Remember this globally as target *"renao_concordium"*
  - Establish Communications No Message: Root

## Triggered By (1)

Events that fire this event:

- [The Judgment of Lembatta](https://www.stnewhorizons.org/ai/events/STH_lembatta.200.md) (`STH_lembatta.200`) - via option 1 "Renew the quarantine and preserve their sacrifice.", option 2 "Open the archives and extract what can be learned.", option 3 "Reforge the Veil into a strategic instrument.", option 4 "Assimilate the Veil and all knowledge within it."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`)
- depth 1: [The Judgment of Lembatta](https://www.stnewhorizons.org/ai/events/STH_lembatta.200.md) (`STH_lembatta.200`)
- depth 2: [`STH_lembatta.205`](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md) <- **this event**
- depth 2: [The Renao Emerge](https://www.stnewhorizons.org/ai/events/STH_lembatta.210.md) (`STH_lembatta.210`)
- depth 2: [A Cautious Opening](https://www.stnewhorizons.org/ai/events/STH_lembatta.220.md) (`STH_lembatta.220`)
- depth 2: [War in the Red Lanes](https://www.stnewhorizons.org/ai/events/STH_lembatta.230.md) (`STH_lembatta.230`)
- depth 2: [Resistance on Onferin](https://www.stnewhorizons.org/ai/events/STH_lembatta.240.md) (`STH_lembatta.240`)
- depth 2: [The Acheron Record](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) (`STH_lembatta.300`)
- depth 3: [The Renao Delegation](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) (`STH_lembatta.301`)
- depth 4: [The Lembatta Accord](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) (`STH_lembatta.302`)
- depth 5: [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`)

## Flags set by this event

`lembatta_renao_country`, `lembatta_renao_protectorate`, `organic_species`, `renao_concordium`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
