# The Romulan Free State

- **Type:** Event
- **ID:** `STH_admonition.142`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.142](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.142)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** The Romulan Free State (text key `STH_admonition.142.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_free_state` ([image](https://www.stnewhorizons.org/pictures/romulan_free_state.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The brutal destruction of our home, Romulus, and many of our core colony worlds has left the Romulan Star Empire in a mortally wounded state. Many within the Empire consider the old system destroyed along with the ruins of our homeworld, and that a new republic should be born from the death and chaos of the supernova that has devastated our worlds.

The Romulan Free State would represent the start of a new era for the empire.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **For every owned planet:**
    - **Where:**
      - Is not the capital
      - Is a colony
    - **Randomly choose one of:**
      - **70:**
        - **The planet:**
          - Set Carrier Flag: Romulan Free State Planet
      - **30:**
        - **The planet:**
          - Set Carrier Flag: Romulan Republic Planet
- **Create a new country:**
  - Name: Romulan Republic
  - Type: Fail text
  - Authority: Democratic
  - **Civics:**
    - Civic: Beacon of Liberty
    - Civic: Citizen Service
  - Origin: Separatists
  - Species: Event Target:RomulanSpecies
  - **Ethos:**
    - Ethic: Militarist
    - Ethic: Materialist
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Romulan3.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - customcolor1720
      - green
      - null
      - null
  - Ignore Initial Colony Error: **yes**
  - **Effect:**
    - Set Country Type: Fail text
    - Set country flag *"major_Faction"*
    - Set country flag *"romulan_free_republic"*
    - Remember this globally as target *"romulan_free_republic"*
    - Set Graphical Culture: Romulan
    - Establish Communications No Message: Event Target:Romulan Star Empire
- **The newly created country:**
  - **Create a new leader:**
    - Class: Random Ruler
    - Species: Owner Species
    - Name:
    - Skill:
  - Apply modifier **"A Free Romulan People"**
  - Gain Unity +3000, Alloys +15000, Minerals +20000, Energy Credits +25000, Trained Officers +5000, Dilithium +10000, Food +20000, Supplies +17000, Influence +1000, Topaline +500, Trellium-D +1000, Duranium Plates +500, Deuterium +500
  - **If the following is true:**
    - Target "romulan star empire" exists
  - **Then do:**
    - **Copy Techs From:**
      - **Target:** event_target:romulan_star_empire
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
  - Transfer ownership to: Target "romulan free republic"
  - **The star system -> Starbase:**
    - Transfer ownership to: Target "romulan free republic"
  - **The star system:**
    - **Every Fleet In System:**
      - **Where:**
        - Is owned by Target "romulan star empire"
      - Transfer ownership to: Target "romulan free republic"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"tng_neutral_zone"* is set
    - Destroy country: yes

## Options (2)

1. Become the Romulan Free State.
2. The Romulan Star Empire Still lives.

## Option 1 of 2: Become the Romulan Free State.

Button text key: `STH_admonition.142.a`

### Effects

- ***Behind the scenes:***
  - Rename to **"Romulan Free State"**
  - Set Empire Name: Romulan Free State
  - Set country flag *"romulan_free_state"*
  - **Change Country Flag:**
    - **Icon:**
      - Category: Trek
      - File: Romulan4.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - customcolor1720
      - black
      - null
      - null
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - Add deposit: **Ki Baratan**
    - Add deposit: **Krocton Segment**
    - Add deposit: **Citadel Var'Theldun**
    - Build: **Romulan Senate**
    - Build: **Tal Shiar HQ**
  - **Every Relation:**
    - Trigger event [STH_admonition.143](https://www.stnewhorizons.org/ai/events/STH_admonition.143.md) after 3 days
  - **Every Relation:**
    - End Rivalry: Root
    - **The root scope:**
      - End Rivalry: Prev
  - Apply opinion modifier *"opinion_broke_away_from"* towards Target "romulan free republic"
  - **For every owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Romulan Republic Planet
    - Transfer ownership to: Target "romulan free republic"
    - **The star system -> Starbase:**
      - Transfer ownership to: Target "romulan free republic"
    - **The star system:**
      - **Every Fleet In System:**
        - **Where:**
          - Is owned by Target "romulan star empire"
        - Transfer ownership to: Target "romulan free republic"
      - **Add Claims:**
        - Who: Event Target:Romulan Star Empire

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

### Triggers events

- [The Romulan Free State](https://www.stnewhorizons.org/ai/events/STH_admonition.143.md) (`STH_admonition.143`)

### Flags set

`romulan_free_state`

## Option 2 of 2: The Romulan Star Empire Still lives.

Button text key: `STH_admonition.142.b`

### Effects

- Massive Fixed Unity Reward: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Add deposit: **Ki Baratan**
  - Add deposit: **Citadel Var'Theldun**
  - Add deposit: **Krocton Segment**
  - Build: **Romulan Senate**
  - Build: **Tal Shiar HQ**
- Trigger event [STH_admonition.144](https://www.stnewhorizons.org/ai/events/STH_admonition.144.md) after 2 days
- **For every owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Romulan Republic Planet
  - Transfer ownership to: Target "romulan free republic"
  - **The star system -> Starbase:**
    - Transfer ownership to: Target "romulan free republic"
  - **The star system:**
    - **Every Fleet In System:**
      - **Where:**
        - Is owned by Target "romulan star empire"
      - Transfer ownership to: Target "romulan free republic"
    - **Add Claims:**
      - Who: Event Target:Romulan Star Empire

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 80`

### Triggers events

- [`STH_admonition.144`](https://www.stnewhorizons.org/ai/events/STH_admonition.144.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- Trigger event [STH_admonition.2000](https://www.stnewhorizons.org/ai/events/STH_admonition.2000.md) after 5 days

## Triggered By (1)

Events that fire this event:

- [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.139.md) (`STH_admonition.139`) - via option 1 "We will rebuild."

## Triggers (3)

Events this event fires:

- [The Romulan Free State](https://www.stnewhorizons.org/ai/events/STH_admonition.143.md) (`STH_admonition.143`) - from option 1
- [`STH_admonition.144`](https://www.stnewhorizons.org/ai/events/STH_admonition.144.md) - from option 2
- [Reman Indepedance](https://www.stnewhorizons.org/ai/events/STH_admonition.2000.md) (`STH_admonition.2000`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) (`STH_admonition.137`)
- depth 3: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.138.md) (`STH_admonition.138`)
- depth 4: [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.139.md) (`STH_admonition.139`)
- depth 5: [The Romulan Free State](https://www.stnewhorizons.org/ai/events/STH_admonition.142.md) (`STH_admonition.142`) <- **this event**

## Flags set by this event

`major_Faction`, `romulan_free_republic`, `romulan_free_state`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
