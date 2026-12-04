# Klingon-Cardassian Alliance

- **Type:** Event
- **ID:** `STH_tng_mu.2`
- **Listed in:** [Events > STH_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.2](https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng_mu` (faction: generic, category: misc, 12 events)
- **Title:** Klingon-Cardassian Alliance (text key `STH_tng_mu.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_tng_mu_scenario_mechanics.txt`

## Description

Our alliance has brought us glory and honour in equal amounts, but most importantly it has crushed the foul Terran Empire and placed us as the dominant power across the Quadrant.

The time has come to cement the alliance as more than just a battle force, we must decide where to base our capital and centre of our new Empire.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Ensure Klingon Cardassian Species Exist: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"kca_ruler"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"mirror_klingon_empire"* is set OR Country flag *"klingon_empire"* is set OR Country flag *"mirror_klingon_cardassian_alliance_empire_start"* is set OR Country flag *"mirror_klingon_cardassian_alliance"* is set OR Country flag *"klingon_cardassian_alliance"* is set
  - Remember this globally as target *"klingon_empire"*
  - Remember this globally as target *"mirror_klingon_empire"*
  - Create Mu Klingon Starting Planets: **yes**
  - **If the following is true:**
    - **None of the following:**
      - **For any owned leader where:**
        - Leader flag *"gorkonLeader"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Official
      - Species: Event Target:KlingonSpecies
      - Name: Gorkon
      - Gender: Male
      - +28 Set Age
      - +2 Skill
      - **Traits:**
        - Trait: Reformer
        - Trait: House of Gorkon
        - Trait: Diplomat
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"gorkonLeader"*
        - Kdf Hero Recruit Message: **yes**
        - Set leader flag *"leader_klingon_house_gorkon"*
        - Set leader flag *"leader_klingon_house_selected"*
        - Change Leader Portrait: CharGorkon
        - Remember this globally as target *"gorkonLeader"*
    - Assign leader: Target "gorkonLeader"
- **Pick a random country:**
  - **Where:**
    - Country flag *"mirror_cardassian_union"* is set OR Country flag *"cardassian_union"* is set
  - Create Mu Cardassian Starting Planets: **yes**
- **If the following is true:**
  - Country flag *"cardassian_union"* is set OR Country flag *"mirror_cardassian_union"* is set
  - **None of the following:**
    - **For any country where:**
      - Country flag *"mirror_klingon_empire"* is set OR Country flag *"klingon_empire"* is set OR Country flag *"mirror_klingon_cardassian_alliance_empire_start"* is set OR Country flag *"mirror_klingon_cardassian_alliance"* is set OR Country flag *"klingon_cardassian_alliance"* is set
- **Then do:**
  - Create Mu Klingon Starting Planets: **yes**

## Options (3)

1. What does the mean?
2. Klingon Homeworld.
3. Cardassian Homeworld.

## Option 1 of 3: What does the mean?

Button text key: `STH_tng_mu.2.a`

### Effects

- **Response text:** This chosen world will become the capital planet for the KCA regardless of which empire you started as. The other empire will be merged into yours and cease to exist as a separate civilisation.
- *Dialog only - no gameplay effects*

## Option 2 of 3: Klingon Homeworld.

Button text key: `STH_tng_mu.2.b`

### Effects

- Rename to **"Klingon-Cardassian Alliance"**
- Remember this globally as target *"klingon_cardassian_alliance"*
- Remember this globally as target *"mirror_klingon_cardassian_alliance"*
- Remember this globally as target *"klingon_empire"*
- Remember this globally as target *"mirror_klingon_empire"*
- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Mirror2.Dds
  - **Background:**
    - Category: Backgrounds
    - File: Stripes.Dds
  - **Colors:**
    - customcolor1601
    - customcolor557
    - null
    - null
- Set Graphical Culture: Kc Alliance 01
- **Give Technology:**
  - Tech: Patrol Frigate Blueprints
  - Message: **no**
- **Give Technology:**
  - Tech: Destroyer Blueprints
  - Message: **no**
- **Give Technology:**
  - Tech: Cruiser Blueprints
  - Message: **no**
- **Give Technology:**
  - Tech: Battlecruiser Blueprints
  - Message: **no**
- Set country flag *"klingon_cardassian_alliance"*
- Set country flag *"klingon_cardassian_alliance_tng"*
- Set country flag *"mirror_klingon_cardassian_alliance"*
- Set country flag *"mirror_klingon_cardassian_alliance_tng"*
- Set country flag *"mirror_universe_ethics"*
- Remove country flag *"klingon_empire"*
- Remove country flag *"cardassian_union"*
- Remove country flag *"mirror_klingon_empire"*
- Remove country flag *"mirror_cardassian_union"*
- Remove country flag *"mirror_klingon_cardassian_alliance_empire_start"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"mirror_klingon_empire"* is set OR Country flag *"klingon_empire"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "klingon cardassian alliance"
  - **For every owned fleet:**
    - Transfer ownership to: Target "klingon cardassian alliance"
- **Pick a random country:**
  - **Where:**
    - Country flag *"mirror_cardassian_union"* is set OR Country flag *"cardassian_union"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "klingon cardassian alliance"
  - **For every owned fleet:**
    - Transfer ownership to: Target "klingon cardassian alliance"
  - Destroy country: yes
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Qunos
  - Set Capital: **yes**
- Ensure Klingon Cardassian Alliance Species Rights: **yes**
- Establish Communications No Message: Event Target:Terran Empire
- Trigger event [STH_tng_mu.14](https://www.stnewhorizons.org/ai/events/STH_tng_mu.14.md) after 1 days

### Triggers events

- [`STH_tng_mu.14`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.14.md)

### Flags set

`klingon_cardassian_alliance`, `klingon_cardassian_alliance_tng`, `mirror_klingon_cardassian_alliance`, `mirror_klingon_cardassian_alliance_tng`, `mirror_universe_ethics`

## Option 3 of 3: Cardassian Homeworld.

Button text key: `STH_tng_mu.2.c`

### Effects

- Rename to **"Klingon-Cardassian Alliance"**
- Remember this globally as target *"klingon_cardassian_alliance"*
- Remember this globally as target *"mirror_klingon_cardassian_alliance"*
- Remember this globally as target *"klingon_empire"*
- Remember this globally as target *"mirror_klingon_empire"*
- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Mirror2.Dds
  - **Background:**
    - Category: Backgrounds
    - File: Stripes.Dds
  - **Colors:**
    - customcolor1601
    - customcolor557
    - null
    - null
- Set Graphical Culture: Kc Alliance 01
- **Give Technology:**
  - Tech: Patrol Frigate Blueprints
  - Message: **no**
- **Give Technology:**
  - Tech: Destroyer Blueprints
  - Message: **no**
- **Give Technology:**
  - Tech: Cruiser Blueprints
  - Message: **no**
- **Give Technology:**
  - Tech: Battlecruiser Blueprints
  - Message: **no**
- Set country flag *"klingon_cardassian_alliance"*
- Set country flag *"klingon_cardassian_alliance_tng"*
- Set country flag *"mirror_klingon_cardassian_alliance"*
- Set country flag *"mirror_klingon_cardassian_alliance_tng"*
- Set country flag *"mirror_universe_ethics"*
- Remove country flag *"klingon_empire"*
- Remove country flag *"cardassian_union"*
- Remove country flag *"mirror_klingon_empire"*
- Remove country flag *"mirror_cardassian_union"*
- Remove country flag *"mirror_klingon_cardassian_alliance_empire_start"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"mirror_klingon_empire"* is set OR Country flag *"klingon_empire"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "klingon cardassian alliance"
  - **For every owned fleet:**
    - Transfer ownership to: Target "klingon cardassian alliance"
  - Destroy country: yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"mirror_cardassian_union"* is set OR Country flag *"cardassian_union"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "klingon cardassian alliance"
  - **For every owned fleet:**
    - Transfer ownership to: Target "klingon cardassian alliance"
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Cardassia
  - Set Capital: **yes**
- Ensure Klingon Cardassian Alliance Species Rights: **yes**
- Establish Communications No Message: Event Target:Terran Empire
- Trigger event [STH_tng_mu.14](https://www.stnewhorizons.org/ai/events/STH_tng_mu.14.md) after 1 days

### Triggers events

- [`STH_tng_mu.14`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.14.md)

### Flags set

`klingon_cardassian_alliance`, `klingon_cardassian_alliance_tng`, `mirror_klingon_cardassian_alliance`, `mirror_klingon_cardassian_alliance_tng`, `mirror_universe_ethics`

## Triggers (1)

Events this event fires:

- [`STH_tng_mu.14`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.14.md) - from option 2, option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Klingon-Cardassian Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.2.md) (`STH_tng_mu.2`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon-Cardassian Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.2.md) (`STH_tng_mu.2`) <- **this event**
- depth 1: [`STH_tng_mu.14`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.14.md)
- depth 2: [`STH_tng_mu.15`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.15.md)

## Flags set by this event

`gorkonLeader`, `klingon_cardassian_alliance`, `klingon_cardassian_alliance_tng`, `leader_klingon_house_gorkon`, `leader_klingon_house_selected`, `mirror_klingon_cardassian_alliance`, `mirror_klingon_cardassian_alliance_tng`, `mirror_universe_ethics`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
