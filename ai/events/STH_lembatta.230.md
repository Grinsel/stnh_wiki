# War in the Red Lanes

- **Type:** Event
- **ID:** `STH_lembatta.230`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.230](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.230)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** War in the Red Lanes (text key `STH_lembatta.230.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_battle` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster_battle.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

Our decision to weaponize the Ashen Veil has drawn an immediate answer from Onferin. The Renao denounce us as violators of the compact that preserved Lembatta for generations. Their ships rise from the hidden lanes and their starbase locks the cluster down under arms.

They will not yield the Lembatta Cluster to those who would turn its quarantine into a weapon.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "lembatta renao country":**
  - Establish Communications No Message: Root
  - Apply opinion modifier *"opinion_threat"* towards The root scope
  - **If the following is true:**
    - **None of the following:**
      - **Has Casus Belli:**
        - **Target:** root
        - Type: Cb Total Conquest
  - **Then do:**
    - **Add Casus Belli:**
      - Type: Cb Total Conquest
      - Who: Root
      - `days = 7200`
    - **Declare War:**
      - **Target:** root
      - Name: War For Lembatta
      - Attacker War Goal: Wg Total Conquest
- Apply opinion modifier *"opinion_threat"* towards Target "lembatta renao country"

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [The Judgment of Lembatta](https://www.stnewhorizons.org/ai/events/STH_lembatta.200.md) (`STH_lembatta.200`) - via option 3 "Reforge the Veil into a strategic instrument."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Citadel Node](https://www.stnewhorizons.org/ai/events/STH_lembatta.106.md) (`STH_lembatta.106`)
- depth 1: [The Judgment of Lembatta](https://www.stnewhorizons.org/ai/events/STH_lembatta.200.md) (`STH_lembatta.200`)
- depth 2: [`STH_lembatta.205`](https://www.stnewhorizons.org/ai/events/STH_lembatta.205.md)
- depth 2: [The Renao Emerge](https://www.stnewhorizons.org/ai/events/STH_lembatta.210.md) (`STH_lembatta.210`)
- depth 2: [A Cautious Opening](https://www.stnewhorizons.org/ai/events/STH_lembatta.220.md) (`STH_lembatta.220`)
- depth 2: [War in the Red Lanes](https://www.stnewhorizons.org/ai/events/STH_lembatta.230.md) (`STH_lembatta.230`) <- **this event**
- depth 2: [Resistance on Onferin](https://www.stnewhorizons.org/ai/events/STH_lembatta.240.md) (`STH_lembatta.240`)
- depth 2: [The Acheron Record](https://www.stnewhorizons.org/ai/events/STH_lembatta.300.md) (`STH_lembatta.300`)
- depth 3: [The Renao Delegation](https://www.stnewhorizons.org/ai/events/STH_lembatta.301.md) (`STH_lembatta.301`)
- depth 4: [The Lembatta Accord](https://www.stnewhorizons.org/ai/events/STH_lembatta.302.md) (`STH_lembatta.302`)
- depth 5: [Opportunity: Establish the Lembatta Accord Field Office](https://www.stnewhorizons.org/ai/events/STH_lembatta.164.md) (`STH_lembatta.164`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
