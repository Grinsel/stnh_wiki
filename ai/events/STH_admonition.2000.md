# Reman Indepedance

- **Type:** Event
- **ID:** `STH_admonition.2000`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.2000](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Reman Indepedance (text key `STH_admonition.2000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_reman1` ([image](https://www.stnewhorizons.org/pictures/reman1.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

In the wake of the destruction of our homeworld and the break up of the Star Empire, we have been hit with a further act of betrayal, the Reman who have long been our slaves have taken this chance to break free and form their own empire!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - **None of the following:**
      - **Any System Planet:**
        - Is a colony
  - **Random System Planet:**
    - **Where:**
      - Is Star: **no**
      - Is Asteroid: **no**
      - Is Gas Giant: **no**
    - Change Pc: Class M-O (Temperate)
    - **Create a new country:**
      - Name: Reman Free States
      - Ship Prefix: IRW
      - Type: Fail text
      - Auto Delete: **no**
      - Name List: Reman
      - Ignore Initial Colony Error: **yes**
      - Species: Event Target:RemanSpecies
      - **Flag:**
        - **Icon:**
          - Category: Zoological
          - File: Flag Zoological 7.Dds
        - **Background:**
          - Category: Backgrounds
          - File: Circle.Dds
        - **Colors:**
          - black
          - green
          - null
          - null
      - **Ethos:**
        - Ethic: Militarist
      - Authority: Oligarchic
      - Origin: Militaristic
      - **Effect:**
        - Set Graphical Culture: Reman 01
        - Set country flag *"reman_free_state"*
        - Set country flag *"alpha_beta_empire"*
        - Set country flag *"sth_event_country"*
        - Set country flag *"major_Faction"*
        - Set country flag *"botf_minor"*
        - Remember this globally as target *"reman_free_state"*
        - **Copy Techs From:**
          - **Target:** event_target:romulan_star_empire
        - Apply modifier **"A Free Romulan People"** for 5000 days
        - Gain Unity +3000, Alloys +15000, Minerals +20000, Energy Credits +25000, Trained Officers +5000, Dilithium +10000, Food +20000, Supplies +17000, Influence +1000, Topaline +500, Trellium-D +1000, Duranium Plates +500, Deuterium +500
    - Transfer ownership to: Target "reman free state"
    - **The star system:**
      - **Starbase:**
        - Set starbase size: **Starbase (Level IV)**
        - **Set starbase module:**
          - +1 Slot
          - Module: Shipyard
        - **Set starbase module:**
          - +2 Slot
          - Module: Shipyard

## Options (2)

1. Those traitors!
2. Become the Reman Republic.

## Option 1 of 2: Those traitors!

Button text key: `STH_admonition.2000.a`

### Effects

- Apply opinion modifier *"opinion_broke_away_from"* towards Target "reman free state"
- **Target "reman free state":**
  - Apply opinion modifier *"opinion_broke_away"* towards Target "romulan star empire"
- Establish Communications No Message: Event Target:Romulan Star Empire
- Establish Communications No Message: Event Target:Romulan Free Republic

## Option 2 of 2: Become the Reman Republic.

Button text key: `STH_admonition.2000.b`

### Effects

- **Target "reman free state":**
  - Set Player: Root
- Apply opinion modifier *"opinion_broke_away_from"* towards Target "reman free state"
- **Target "reman free state":**
  - Apply opinion modifier *"opinion_broke_away"* towards Target "romulan star empire"
- Establish Communications No Message: Event Target:Romulan Star Empire
- Establish Communications No Message: Event Target:Romulan Free Republic

## Triggered By (1)

Events that fire this event:

- [The Romulan Free State](https://www.stnewhorizons.org/ai/events/STH_admonition.142.md) (`STH_admonition.142`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) (`STH_admonition.137`)
- depth 3: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.138.md) (`STH_admonition.138`)
- depth 4: [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.139.md) (`STH_admonition.139`)
- depth 5: [The Romulan Free State](https://www.stnewhorizons.org/ai/events/STH_admonition.142.md) (`STH_admonition.142`)
- depth 6: [Reman Indepedance](https://www.stnewhorizons.org/ai/events/STH_admonition.2000.md) (`STH_admonition.2000`) <- **this event**

## Flags set by this event

`alpha_beta_empire`, `botf_minor`, `major_Faction`, `reman_free_state`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
