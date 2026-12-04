# STH_gomtuu.100

- **Type:** Event
- **ID:** `STH_gomtuu.100`
- **Listed in:** [Events > STH_gomtuu](groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.100](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.100)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_gomtuu_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Queue Actions:**
  - **Find Closest System:**
    - **Found System:**
      - Move To: THIS
  - **Effect:**
    - Id: STH Gomtuu.100.Effect.1
    - **ROOT:**
      - Delete Fleet: This
      - **The owner:**
        - Destroy country: yes

## Triggered By (5)

Events that fire this event:

- [Gomtuu departs unhappy](STH_gomtuu.20.md) (`STH_gomtuu.20`) - via option 1 "Farewell."
- [\[gomtuu_leader.GetName\] & Gomtuu depart together](STH_gomtuu.21.md) (`STH_gomtuu.21`) - via option 1 "Good luck \[gomtuu_leader.GetName\]."
- [Gomtuu departs alone](STH_gomtuu.22.md) (`STH_gomtuu.22`) - via option 1 "Farewell Gomtuu."
- [Gomtuu departs alone](STH_gomtuu.23.md) (`STH_gomtuu.23`) - via option 1 "This is a shame."
- [Gomtuu Defeats Pirates](STH_gomtuu.30.md) (`STH_gomtuu.30`) - via option 1 "Let us hope for the best."

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](STH_gomtuu.7.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [Pirates defeated](STH_gomtuu.17.md) (`STH_gomtuu.17`)
- depth 4: [Gomtuu departs unhappy](STH_gomtuu.20.md) (`STH_gomtuu.20`)
- depth 5: [`STH_gomtuu.100`](STH_gomtuu.100.md) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
