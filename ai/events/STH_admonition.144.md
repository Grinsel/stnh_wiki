# STH_admonition.144

- **Type:** Event
- **ID:** `STH_admonition.144`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.144](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.144)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_admonition_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply opinion modifier *"opinion_broke_away"* towards Target "romulan free state"
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **For every owned planet:**
    - **Where:**
      - Is not the capital
      - Is a colony
    - **Randomly choose one of:**
      - **50:**
      - **40:**
        - Transfer ownership to: Target "romulan free republic"
        - **The star system -> Starbase:**
          - Transfer ownership to: Target "romulan free republic"
      - **10:**
        - **If the following is true:**
          - Target "reman free state" exists
        - **Then do:**
          - Transfer ownership to: Target "reman free state"
          - **The star system -> Starbase:**
            - Transfer ownership to: Target "reman free state"
- **Target "romulan free republic":**
  - +0.0005 Create Fleet From Naval Cap
  - +0.01 Create Fleet From Naval Cap
- **For every country:**
  - **Where:**
    - Has Established Contact: Event Target:Romulan Star Empire
  - Establish Communications No Message: Event Target:Romulan Free Republic

## Triggered By (1)

Events that fire this event:

- [The Romulan Free State](https://www.stnewhorizons.org/ai/events/STH_admonition.142.md) (`STH_admonition.142`) - via option 2 "The Romulan Star Empire Still lives."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) (`STH_admonition.137`)
- depth 3: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.138.md) (`STH_admonition.138`)
- depth 4: [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.139.md) (`STH_admonition.139`)
- depth 5: [The Romulan Free State](https://www.stnewhorizons.org/ai/events/STH_admonition.142.md) (`STH_admonition.142`)
- depth 6: [`STH_admonition.144`](https://www.stnewhorizons.org/ai/events/STH_admonition.144.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
