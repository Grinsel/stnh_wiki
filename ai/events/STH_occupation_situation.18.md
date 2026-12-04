# Resource Collection

- **Type:** Event
- **ID:** `STH_occupation_situation.18`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.18](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Resource Collection (text key `STH_occupation_situation.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Attention Bajoran Workers! It is once again time to lay down your tools and allow your Cardassian overseers the chance to collect the efforts of your labours.

Any attempt to prevent us from completing this activity will be met with severe force and punishment for you and your families.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Has trait **Cardassian Prefect**
    - Remember this as target *"bajoran_occupation_prefect"*

## Options (3)

1. Release all materials.
2. Release most of the materials.
3. Attempt to conceal most materials.

## Option 1 of 3: Release all materials.

Button text key: `STH_occupation_situation.18.a`

### Effects

- Gain Minerals -7500, Alloys -5000, Food -5000
- **Target "cardassian union":**
  - Trigger event [STH_occupation_situation.19](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.19.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x5)** if
  - **For any country where:**
    - Country flag *"cardassian_union"* is set OR Country flag *"bajoran_republic"* is set
    - **Any Situation:**
      - Current Stage: The Occupation.
- **More likely (x1.5)** if
  - **For any country where:**
    - Country flag *"cardassian_union"* is set OR Country flag *"bajoran_republic"* is set
    - **Any Situation:**
      - Current Stage: The birth of a resistance.

### Triggers events

- [Resource Collection](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.19.md) (`STH_occupation_situation.19`)

## Option 2 of 3: Release most of the materials.

Button text key: `STH_occupation_situation.18.b`

### Effects

- Gain Minerals -5000, Alloys -2500, Food -5000
- **Target "cardassian union":**
  - Trigger event [STH_occupation_situation.20](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.20.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x5)** if
  - **For any country where:**
    - Country flag *"cardassian_union"* is set OR Country flag *"bajoran_republic"* is set
    - **Any Situation:**
      - Current Stage: The birth of a resistance.
- **More likely (x1.5)** if
  - **For any country where:**
    - Country flag *"cardassian_union"* is set OR Country flag *"bajoran_republic"* is set
    - **Any Situation:**
      - Current Stage: The Occupation.
- **More likely (x2)** if
  - **For any country where:**
    - Country flag *"cardassian_union"* is set OR Country flag *"bajoran_republic"* is set
    - **Any Situation:**
      - Current Stage: Open Rebellion.

### Triggers events

- [STH_occupation_situation.20.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.20.md) (`STH_occupation_situation.20`)

## Option 3 of 3: Attempt to conceal most materials.

Button text key: `STH_occupation_situation.18.c`

### Effects

- Gain Minerals -1000, Alloys -500, Food -500
- **Target "cardassian union":**
  - Trigger event [STH_occupation_situation.21](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.21.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1.5`
- **More likely (x10)** if
  - **For any country where:**
    - Country flag *"cardassian_union"* is set OR Country flag *"bajoran_republic"* is set
    - **Any Situation:**
      - Current Stage: Planetary Resistance.

### Triggers events

- [STH_occupation_situation.21.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.21.md) (`STH_occupation_situation.21`)

## Triggered By (1)

Events that fire this event:

- [Harvest Resources](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.17.md) (`STH_occupation_situation.17`) - via option 1 "Approach the Bajorans."

## Triggers (3)

Events this event fires:

- [Resource Collection](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.19.md) (`STH_occupation_situation.19`) - from option 1
- [STH_occupation_situation.20.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.20.md) (`STH_occupation_situation.20`) - from option 2
- [STH_occupation_situation.21.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.21.md) (`STH_occupation_situation.21`) - from option 3

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Report from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.15.md) (`STH_occupation_situation.15`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Report from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.15.md) (`STH_occupation_situation.15`)
- depth 1: [A New Bajoran Prefect](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.16.md) (`STH_occupation_situation.16`)
- depth 1: [Harvest Resources](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.17.md) (`STH_occupation_situation.17`)
- depth 2: [Resource Collection](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.18.md) (`STH_occupation_situation.18`) <- **this event**
- depth 3: [Resource Collection](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.19.md) (`STH_occupation_situation.19`)
- depth 3: [STH_occupation_situation.20.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.20.md) (`STH_occupation_situation.20`)
- depth 3: [STH_occupation_situation.21.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.21.md) (`STH_occupation_situation.21`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
