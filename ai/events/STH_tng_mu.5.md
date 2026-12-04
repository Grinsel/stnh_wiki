# Republic of Hope

- **Type:** Event
- **ID:** `STH_tng_mu.5`
- **Listed in:** [Events > STH_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.5](https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng_mu` (faction: generic, category: misc, 12 events)
- **Title:** Republic of Hope (text key `STH_tng_mu.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_tng_mu_scenario_mechanics.txt`

## Description

We have lived too long under the oppression of the Terrans and our freedom came at a terrible price, but with the Terran Empire in ruins now is our chance to form our republic, a republic free from those who seek to oppress us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"coh_ruler"*
- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"sarek"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VulcanSpecies
    - Name: Sarek
    - Gender: Male
    - +55 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Intellectual
      - Trait: Righteous
    - **Effect:**
      - Change Leader Portrait: CharMirrorSarek
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"sarek"*
      - Legend Hero Recruit Message: **yes**
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2165
      - Remember this globally as target *"sarekLeader"*
- Assign leader: Target "sarekLeader"

## Options (3)

1. Relocate to Vulcan.
2. Relocate to Andoria.
3. Relocate to Tellar.

## Option 1 of 3: Relocate to Vulcan.

Button text key: `STH_tng_mu.5.a`

### Effects

- Rename to **"Republic Of Hope"**
- Set Empire Name: Republic Of Hope
- Remember this globally as target *"coalition_of_hope"*
- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Coalition Of Hope.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - blue
    - blue
    - null
    - null
- Set Graphical Culture: Coalition Of Hope 01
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
- Set country flag *"coalition_of_hope"*
- Set country flag *"coalition_of_hope_tng"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_rebellion"* is set OR Country flag *"andorian_empire"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set OR Country flag *"vulcan_rebellion"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Pick a random country:**
  - **Where:**
    - Country flag *"coalition_of_hope_tng"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set OR Country flag *"tellarian_rebellion"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Vulcan
  - Set Capital: **yes**
- Apply modifier **"TNG Era Major Empire"** for -1 days
- Establish Communications No Message: Event Target:Terran Empire
- Establish Communications No Message: Event Target:Klingon Cardassian Alliance
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Ad Leonis
  - **The star system:**
    - **Create Starbase:**
      - Size: Outpost
      - Owner: Revent Target:Coalition Of Hope
    - **Every System Planet:**
      - **Where:**
        - Has Deposit For: Mining Station
        - Has Mining Station: **no**
      - **Create Mining Station:**
        - Owner: Event Target:Coalition Of Hope
    - **Every System Planet:**
      - **Set Surveyed:**
        - Surveyed: **yes**
        - Surveyor: Event Target:Coalition Of Hope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 3`
- **More likely (x10000)** if
  - Country flag *"vulcan_high_command"* is set OR Country flag *"vulcan_rebellion"* is set OR Country flag *"coalition_of_hope_tng"* is set

### Flags set

`coalition_of_hope`, `coalition_of_hope_tng`

## Option 2 of 3: Relocate to Andoria.

Button text key: `STH_tng_mu.5.b`

### Effects

- Rename to **"Republic Of Hope"**
- Set Empire Name: Republic Of Hope
- Remember this globally as target *"coalition_of_hope"*
- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Coalition Of Hope.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - blue
    - blue
    - null
    - null
- Set Graphical Culture: Coalition Of Hope 01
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
- Set country flag *"coalition_of_hope"*
- Set country flag *"coalition_of_hope_tng"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_rebellion"* is set OR Country flag *"andorian_empire"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set OR Country flag *"vulcan_rebellion"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Pick a random country:**
  - **Where:**
    - Country flag *"coalition_of_hope_tng"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set OR Country flag *"tellarian_rebellion"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Andoria
  - Set Capital: **yes**
- Apply modifier **"TNG Era Major Empire"** for -1 days
- Establish Communications No Message: Event Target:Terran Empire
- Establish Communications No Message: Event Target:Klingon Cardassian Alliance
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Ad Leonis
  - **The star system:**
    - **Create Starbase:**
      - Size: Outpost
      - Owner: Revent Target:Coalition Of Hope
    - **Every System Planet:**
      - **Where:**
        - Has Deposit For: Mining Station
        - Has Mining Station: **no**
      - **Create Mining Station:**
        - Owner: Event Target:Coalition Of Hope
    - **Every System Planet:**
      - **Set Surveyed:**
        - Surveyed: **yes**
        - Surveyor: Event Target:Coalition Of Hope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x10000)** if
  - Country flag *"andorian_empire"* is set OR Country flag *"andorian_rebellion"* is set

### Flags set

`coalition_of_hope`, `coalition_of_hope_tng`

## Option 3 of 3: Relocate to Tellar.

Button text key: `STH_tng_mu.5.c`

### Effects

- Rename to **"Republic Of Hope"**
- Set Empire Name: Republic Of Hope
- Remember this globally as target *"coalition_of_hope"*
- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: Coalition Of Hope.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - blue
    - blue
    - null
    - null
- Set Graphical Culture: Coalition Of Hope 01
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
- Set country flag *"coalition_of_hope"*
- Set country flag *"coalition_of_hope_tng"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_rebellion"* is set OR Country flag *"andorian_empire"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set OR Country flag *"vulcan_rebellion"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Pick a random country:**
  - **Where:**
    - Country flag *"coalition_of_hope_tng"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set OR Country flag *"tellarian_rebellion"* is set
  - **For every owned planet:**
    - Transfer ownership to: Target "coalition of hope"
  - **For every owned fleet:**
    - Transfer ownership to: Target "coalition of hope"
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Tellar
  - Set Capital: **yes**
- Apply modifier **"TNG Era Major Empire"** for -1 days
- Establish Communications No Message: Event Target:Terran Empire
- Establish Communications No Message: Event Target:Klingon Cardassian Alliance
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Ad Leonis
  - **The star system:**
    - **Create Starbase:**
      - Size: Outpost
      - Owner: Revent Target:Coalition Of Hope
    - **Every System Planet:**
      - **Where:**
        - Has Deposit For: Mining Station
        - Has Mining Station: **no**
      - **Create Mining Station:**
        - Owner: Event Target:Coalition Of Hope
    - **Every System Planet:**
      - **Set Surveyed:**
        - Surveyed: **yes**
        - Surveyor: Event Target:Coalition Of Hope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x10000)** if
  - Country flag *"tellarian_technocracy"* is set OR Country flag *"tellarian_rebellion"* is set

### Flags set

`coalition_of_hope`, `coalition_of_hope_tng`

## Flags set by this event

`coalition_of_hope`, `coalition_of_hope_tng`, `fixPortrait`, `sarek`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
