# Romulan star goes Supernova

- **Type:** Event
- **ID:** `STH_admonition.136`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.136](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.136)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan star goes Supernova (text key `STH_admonition.136.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

With little warning the event many feared and most knew would happen finally occurred, the Romulan star explodes in a flash of brilliant pure white light that would blind and destroy sensory equipment. Those still on Romulus would see the nights sky light up as if it was the middle of the brightest day. The shockwave that follows will destroy any individual, ship and planet left in the system.

Escape is the only option.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Romulan Supernova
    - Abort Situation: This
- **Pick a random system:**
  - **Where:**
    - Star flag *"romulan_homeworld"* is set
  - **The star system:**
    - **Every System Planet:**
      - **Where:**
        - Is Star: **yes**
      - Change Pc: Black Hole
    - **Every System Planet:**
      - **Where:**
        - **None of these:**
          - Has Carrier Flag: Planet Romulus
          - Has Carrier Flag: Planet Remus
          - Is Star: **no**
      - Change Pc: Broken Planet
    - **Every Fleet In System:**
      - Destroy Fleet: This
- **Pick a random system:**
  - **Where:**
    - Star flag *"admonition_system"* is set
  - **The star system:**
    - **Every System Planet:**
      - **Where:**
        - Is Star: **yes**
      - Change Pc: Black Hole
    - **Every System Planet:**
      - **Where:**
        - **None of these:**
          - Is Star: **no**
      - Change Pc: Broken Planet
    - **Every Fleet In System:**
      - Destroy Fleet: This
- **Pick a random system:**
  - **Where:**
    - Star flag *"rator_system"* is set
  - **The star system:**
    - **Every System Planet:**
      - **Where:**
        - Is Star: **yes**
      - Change Pc: Black Hole
    - **Every System Planet:**
      - **Where:**
        - **None of these:**
          - Is Star: **no**
      - Change Pc: Broken Planet
    - **Every Fleet In System:**
      - Destroy Fleet: This
- **Randomly choose one of:**
  - **20:**
  - **40:**
    - **Pick a random system:**
      - **Where:**
        - Star flag *"romulan_terix"* is set
      - **The star system:**
        - **Every System Planet:**
          - **Where:**
            - Is Star: **yes**
          - Change Pc: Black Hole
        - **Every System Planet:**
          - **Where:**
            - **None of these:**
              - Is Star: **no**
          - Change Pc: Broken Planet
      - **Every Fleet In System:**
        - Destroy Fleet: This
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Galorden Core
      - **The star system:**
        - **Every System Planet:**
          - **Where:**
            - Is Star: **yes**
          - Change Pc: Black Hole
        - **Every System Planet:**
          - **Where:**
            - **None of these:**
              - Is Star: **no**
          - Change Pc: Broken Planet
        - **Every Fleet In System:**
          - Destroy Fleet: This
  - **30:**
    - **Pick a random system:**
      - **Where:**
        - Star flag *"romulan_romii"* is set
      - **The star system:**
        - **Every System Planet:**
          - **Where:**
            - Is Star: **yes**
          - Change Pc: Black Hole
          - Remember this as target *"romii_star"*
        - **Every System Planet:**
          - **Where:**
            - **None of these:**
              - Is Star: **no**
          - Change Pc: Broken Planet
        - **Every Fleet In System:**
          - Destroy Fleet: This
        - **Create Ambient Object:**
          - Type: Dust Nebula Orange 03 Object Small
          - Location: Event Target:Romii Star
        - **Create Ambient Object:**
          - Type: Dust Nebula Orange 03 Object Small
          - Location: Event Target:Romii Star
        - **Create Ambient Object:**
          - Type: Dust Nebula Collapsar 01 Object Large
          - Location: Event Target:Romii Star
        - **Create Ambient Object:**
          - Type: Dust Nebula Collapsar 02 Object Small
          - Location: Event Target:Romii Star
        - **Create Ambient Object:**
          - Type: Dust Nebula Blue 01 Object Medium
          - Location: Event Target:Romii Star
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Galorden Core
      - **The star system:**
        - **Every System Planet:**
          - **Where:**
            - Is Star: **yes**
          - Change Pc: Black Hole
        - **Every System Planet:**
          - **Where:**
            - **None of these:**
              - Is Star: **no**
          - Change Pc: Broken Planet
        - **Every Fleet In System:**
          - Destroy Fleet: This
  - **10:**
    - **Pick a random system:**
      - **Where:**
        - Star flag *"romulan_terix"* is set
      - **The star system:**
        - **Every System Planet:**
          - **Where:**
            - Is Star: **yes**
          - Change Pc: Black Hole
          - Remember this as target *"terix_star"*
        - **Random Galaxy Planet:**
          - **Where:**
            - Has Carrier Flag: Planet Terix
          - Change Pc: Shattered Planet
        - **Every System Planet:**
          - **Where:**
            - **None of these:**
              - Is Star: **no**
          - Change Pc: Broken Planet
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Galorden Core
      - Destroy Colony: **yes**
      - Change Pc: Shattered Planet
      - **The star system:**
        - **Every System Planet:**
          - **Where:**
            - Is Star: **yes**
          - Change Pc: B-Type Anomaly
          - Remember this as target *"galorden_star"*
        - **Create Ambient Object:**
          - Type: Dust Nebula Orange 03 Object Small
          - Location: Event Target:Galorden Star
        - **Create Ambient Object:**
          - Type: Dust Nebula Orange 03 Object Small
          - Location: Event Target:Galorden Star
        - **Create Ambient Object:**
          - Type: Dust Nebula Collapsar 01 Object Large
          - Location: Event Target:Galorden Star
        - **Create Ambient Object:**
          - Type: Dust Nebula Collapsar 02 Object Small
          - Location: Event Target:Galorden Star
        - **Create Ambient Object:**
          - Type: Dust Nebula Blue 01 Object Medium
          - Location: Event Target:Galorden Star
        - **Every System Planet:**
          - **Where:**
            - **None of these:**
              - Is Star: **no**
          - Change Pc: Broken Planet
        - **Every Fleet In System:**
          - Destroy Fleet: This
    - **Pick a random system:**
      - **Where:**
        - Star flag *"romulan_romii"* is set
      - **The star system:**
        - **Every System Planet:**
          - **Where:**
            - Is Star: **yes**
          - Change Pc: Black Hole
          - Remember this as target *"romii_star"*
        - **Random Galaxy Planet:**
          - **Where:**
            - Has Carrier Flag: Planet Romii
          - Change Pc: Shattered Planet
        - **Every System Planet:**
          - **Where:**
            - **None of these:**
              - Is Star: **no**
          - Destroy Colony: **yes**
          - Change Pc: Broken Planet
      - **Create Ambient Object:**
        - Type: Dust Nebula Orange 03 Object Small
        - Location: Event Target:Romii Star
      - **Create Ambient Object:**
        - Type: Dust Nebula Orange 03 Object Small
        - Location: Event Target:Romii Star
      - **Create Ambient Object:**
        - Type: Dust Nebula Collapsar 01 Object Large
        - Location: Event Target:Romii Star
      - **Create Ambient Object:**
        - Type: Dust Nebula Collapsar 02 Object Small
        - Location: Event Target:Romii Star
      - **Create Ambient Object:**
        - Type: Dust Nebula Blue 01 Object Medium
        - Location: Event Target:Romii Star

## Options (1)

1. The end is nigh.

## Option 1 of 1: The end is nigh.

Button text key: `STH_admonition.136.a`

### Effects

- Set global flag *"romulan_star_nova_destroyed"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"garidian_republic"* is set
    - Is AI-controlled
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"garidian_republic"* is set
    - **The capital planet:**
      - Change Pc: Shattered Planet
      - **The star system:**
        - **Every System Planet:**
          - **Where:**
            - Is Star: **yes**
          - Change Pc: B-Type Anomaly
          - Remember this as target *"garid_star"*
          - **Create Ambient Object:**
            - Type: Dust Nebula Orange 03 Object Small
            - Location: Event Target:Garid Star
          - **Create Ambient Object:**
            - Type: Dust Nebula Orange 03 Object Small
            - Location: Event Target:Garid Star
          - **Create Ambient Object:**
            - Type: Dust Nebula Collapsar 01 Object Large
            - Location: Event Target:Garid Star
          - **Create Ambient Object:**
            - Type: Dust Nebula Collapsar 02 Object Small
            - Location: Event Target:Garid Star
          - **Create Ambient Object:**
            - Type: Dust Nebula Blue 01 Object Medium
            - Location: Event Target:Garid Star
        - **Every System Planet:**
          - **Where:**
            - **None of these:**
              - Is Star: **no**
          - Destroy Colony: **yes**
          - Change Pc: Broken Planet
        - **Every Fleet In System:**
          - Destroy Fleet: This
    - Destroy country: yes
- Trigger event [STH_admonition.137](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) after 3 days

### Triggers events

- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) (`STH_admonition.137`)

### Flags set

`romulan_star_nova_destroyed`

## Triggered By (2)

Events that fire this event:

- [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`) - via option 2 "They must accept there is nothing to fear."
- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`) - via option 6 "We must accept our fate.", option 7 "Launch the attack."

## Triggers (1)

Events this event fires:

- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) (`STH_admonition.137`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`) <- **this event**

## Flags set by this event

`romulan_star_nova_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
