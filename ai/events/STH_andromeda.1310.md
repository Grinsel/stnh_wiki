# STH_andromeda.1310

- **Type:** Event
- **ID:** `STH_andromeda.1310`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1310](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1310)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_andromedan_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - **If the following is true:**
    - **None of the following:**
      - **Any System Ambient Object:**
        - Has Ambient Object Flag: Extradimensional System Effect
  - **Then do:**
    - **The star:**
      - **Create Ambient Object:**
        - Type: Extradimensional 1
        - Location: This
      - **Last Created Ambient Object:**
        - Set Ambient Object Flag: Extradimensional System Effect
        - **Set Location:**
          - **Target:** prev
          - +0 Distance
          - Angle:

## Triggered By (1)

Events that fire this event:

- [`STH_andromeda.1301`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md)
- depth 5: [`STH_andromeda.1301`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md)
- depth 6: [`STH_andromeda.1310`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1310.md) <- **this event**

## Flags set by this event

`extradimensional_system_effect`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
