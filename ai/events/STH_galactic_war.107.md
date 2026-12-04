# STH_galactic_war.107

- **Type:** Event
- **ID:** `STH_galactic_war.107`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.107](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.107)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_war_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned planet where:**
    - **The planet:**
      - Has Carrier Flag: Light Of Kahless
      - Is owned by Target "bb federation"
- **Then do:**
  - Set global flag *"binary_stars_federation"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_galactic_war.108](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) after 2 days
- **If the following is true:**
  - **Any Galaxy Planet:**
    - **The planet:**
      - Has Carrier Flag: Light Of Kahless
    - Is Controlled By: Event Target:Klingon Empire
- **Then do:**
  - Set global flag *"binary_stars_klingons"*
  - Trigger event [STH_galactic_war.126](https://www.stnewhorizons.org/ai/events/STH_galactic_war.126.md) after 2 days
- **If the following is true:**
  - **For any country where:**
    - Is AI-controlled
    - Country flag *"united_federation_of_planets"* is set
  - **For any country where:**
    - Is AI-controlled
    - Country flag *"klingon_empire"* is set
- **Then do:**
  - Set global flag *"binary_stars_federation"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_galactic_war.108](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) after 2 days

## Triggered By (1)

Events that fire this event:

- [The House of T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.103.md) (`STH_galactic_war.103`) - via option 2 "Bring honour to the Empire.", option 3 "Bring honour to the Empire."

## Triggers (2)

Events this event fires:

- [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`) - from the event's own effects (not a specific option)
- [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.126.md) (`STH_galactic_war.126`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`)
- depth 4: [`STH_galactic_war.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.107.md) <- **this event**

## Flags set by this event

`binary_stars_federation`, `binary_stars_klingons`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
