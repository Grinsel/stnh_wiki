# STH_espionage_mechanic.911

- **Type:** Event
- **ID:** `STH_espionage_mechanic.911`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.911](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.911)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_espionage_mechanic.txt`

## Trigger Conditions

The event can only fire if:

- Target "sth intel operation target" exists
- Target "sth intel operation spynetwork" exists
- Target "sth intel operation leader" exists
- **Target "sth intel operation leader":**
  - Is Intel Leader: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Target "sth intel operation leader":**
    - Has trait **Section 31 Operative** OR Has trait **Tal Shiar Operative** OR Has trait **Zhat Vash Operative** OR Has trait **Obsidian Order Operative**
- **Then do:**
  - **Randomly choose one of:**
    - **1:**
      - **Add Intel Report:**
        - Category: Government
        - +2 Level
        - `days = 720`
        - Who: Event Target:Sth Intel Operation Target
    - **1:**
      - **Add Intel Report:**
        - Category: Technology
        - +2 Level
        - `days = 720`
        - Who: Event Target:Sth Intel Operation Target
    - **1:**
      - **Add Intel Report:**
        - Category: Diplomacy
        - +2 Level
        - `days = 720`
        - Who: Event Target:Sth Intel Operation Target
    - **1:**
      - **Add Intel Report:**
        - Category: Military
        - +2 Level
        - `days = 720`
        - Who: Event Target:Sth Intel Operation Target
  - Gain Society Research +100, Physics Research +50, Unity +25
  - **Target "sth intel operation spynetwork":**
    - +4 Add Spy Network Level
  - **Target "sth intel operation leader":**
    - +90 Add Experience
- **Otherwise:**
  - **Randomly choose one of:**
    - **1:**
      - **Add Intel Report:**
        - Category: Government
        - +1 Level
        - `days = 540`
        - Who: Event Target:Sth Intel Operation Target
    - **1:**
      - **Add Intel Report:**
        - Category: Diplomacy
        - +1 Level
        - `days = 540`
        - Who: Event Target:Sth Intel Operation Target
    - **1:**
      - **Add Intel Report:**
        - Category: Military
        - +1 Level
        - `days = 540`
        - Who: Event Target:Sth Intel Operation Target
  - Gain Society Research +50, Unity +10
  - **Target "sth intel operation spynetwork":**
    - +2 Add Spy Network Level
  - **Target "sth intel operation leader":**
    - +45 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_espionage_mechanic.910`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.910.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_espionage_mechanic.910`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.910.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage_mechanic.910`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.910.md)
- depth 1: [`STH_espionage_mechanic.911`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.911.md) <- **this event**
- depth 1: [Clean Exit](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.912.md) (`STH_espionage_mechanic.912`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
