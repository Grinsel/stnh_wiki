# Terok Nor

- **Type:** Event
- **ID:** `STH_occupation_situation.40`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.40](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Terok Nor (text key `STH_occupation_situation.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Legates and honourable members of Central Command, I bring to you a suggestion on how we can boost our dwindling gains from Bajor, our industrialists propose the construction of a new Nor-Class starbase in Orbit of the planet, with state-of-the-art ore processing facilities. What better way of constructing the station than using the most expendable resources in the system... the Bajorans themselves!

## Trigger Conditions

The event can only fire if:

- Country flag *"cardassian_union"* is set
- Bajoran Occupation Delayed Event Can Fire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remember this as target *"bajor_target"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Bajoran Prefect: **yes**
  - Remember this as target *"bajoran_occupation_prefect"*

## Options (1)

1. Construct Terok Nor.

## Option 1 of 1: Construct Terok Nor.

Button text key: `STH_occupation_situation.40.a`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remember this as target *"terok_nor_location"*
  - **The star system:**
    - **Spawn Megastructure:**
      - Type: Terok Nor
      - Name: Terok Nor
      - Owner: Event Target:Cardassian Union
      - Planet: Event Target:Terok Nor Location
      - Graphical Culture: Root
      - +10 Orbit Distance
      - +50 Orbit Angle
      - **Init Effect:**
        - Set Megastructure Flag: Terok Nor Station
  - **The owner:**
    - Trigger event [STH_occupation_situation.41](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.41.md) after 6 days

### Triggers events

- [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.41.md) (`STH_occupation_situation.41`)

### Flags set

`terok_nor_station`

## Triggers (1)

Events this event fires:

- [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.41.md) (`STH_occupation_situation.41`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.40.md) (`STH_occupation_situation.40`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.40.md) (`STH_occupation_situation.40`) <- **this event**
- depth 1: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.41.md) (`STH_occupation_situation.41`)
- depth 2: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.42.md) (`STH_occupation_situation.42`)
- depth 2: [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.43.md) (`STH_occupation_situation.43`)
- depth 3: [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.44.md) (`STH_occupation_situation.44`)

## Flags set by this event

`terok_nor_station`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
