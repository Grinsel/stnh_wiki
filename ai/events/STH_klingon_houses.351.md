# A Great House Claims a New System

- **Type:** Event
- **ID:** `STH_klingon_houses.351`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.351](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.351)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** A Great House Claims a New System (text key `STH_klingon_houses.351.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

A Great House has raised its banner over a new system. By imperial right, the High Council may claim \[greatHouseStarbase.GetName\] for the Empire. Loyal Houses will accept the judgement with only minor resentment, but a disloyal House will see it as another insult. Alternatively, we may honour their conquest and let them hold the system in our name, strengthening their loyalty to the Chancellor.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Target "greatHouseBuilder" exists
- Target "greatHouseStarbase" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"klingon_empire"*

## Options (2)

1. The system belongs to the High Council.
2. Let the House keep its prize.

## Option 1 of 2: The system belongs to the High Council.

Button text key: `STH_klingon_houses.351.a`

### Effects

- **Target "greatHouseStarbase":**
  - Transfer ownership to: The root scope
- **Target "greatHouseBuilder":**
  - **If the following is true:**
    - Is Loyal Great House Country: **yes**
  - **Then do:**
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
      - -5 Add Loyalty
    - Apply opinion modifier *"opinion_small_house_dishonour"* towards The root scope
  - **If the following is true:**
    - Is Disloyal Great House Country: **yes**
  - **Then do:**
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
      - -15 Add Loyalty
    - Apply opinion modifier *"opinion_med_house_dishonour"* towards The root scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1000`

## Option 2 of 2: Let the House keep its prize.

Button text key: `STH_klingon_houses.351.b`

### Effects

- **Target "greatHouseBuilder":**
  - **If the following is true:**
    - Is Loyal Great House Country: **yes**
  - **Then do:**
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
      - +20 Add Loyalty
    - Apply opinion modifier *"opinion_large_house_honour"* towards The root scope
  - **If the following is true:**
    - Is Disloyal Great House Country: **yes**
  - **Then do:**
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as The root scope
      - +45 Add Loyalty
    - Apply opinion modifier *"opinion_large_house_honour"* towards The root scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.350`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.350.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_houses.350`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.350.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_houses.350`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.350.md)
- depth 1: [A Great House Claims a New System](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.351.md) (`STH_klingon_houses.351`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
