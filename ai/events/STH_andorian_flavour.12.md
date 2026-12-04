# Incoming Message from Andorian Empire

- **Type:** Event
- **ID:** `STH_andorian_flavour.12`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.12](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Incoming Message from Andorian Empire (text key `STH_andorian_flavour.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `andorian_room` ([image](https://www.stnewhorizons.org/pictures/andorian_room.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

Attention Vulcan High Command, this is General \[andorian_empire_leader.GetName\] of the Andorian Imperial Navy, for too long now you have held onto our property and enforce this agreement with the laughable 2050s Territorial Compromise. This world is ours by rights and we once again press our claim for this world in which Andorian citizens gave their lives to build.

Return it to us, or we take it by force.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Weytahn
  - Remember this as target *"planet_weytahn"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10`
        - Leader flag *"thylekShran"* is set
    - Remember this as target *"andorian_empire_leader"*

## Options (2)

1. Your emotional threats do not concern us.
2. Paan Mokar shall be yours.

## Option 1 of 2: Your emotional threats do not concern us.

Button text key: `STH_andorian_flavour.12.a`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "andorian empire"
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Trigger event [STH_andorian_flavour.13](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`)

## Option 2 of 2: Paan Mokar shall be yours.

Button text key: `STH_andorian_flavour.12.b`

### Effects

- Tiny Fixed Influence Cost: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Trigger event [STH_andorian_flavour.32](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.32.md) after 1 days
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Weytahn
  - Transfer ownership to: Target "andorian empire"
  - **The star system:**
    - **Starbase:**
      - Transfer ownership to: Target "andorian empire"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0.3`

### Triggers events

- [Vulcan hands Weytahn to Andoria](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.32.md) (`STH_andorian_flavour.32`)

## Triggered By (1)

Events that fire this event:

- [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`) - via option 1 "Demand the return of Weytahn."

## Triggers (2)

Events this event fires:

- [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`) - from option 1
- [Vulcan hands Weytahn to Andoria](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.32.md) (`STH_andorian_flavour.32`) - from option 2

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
