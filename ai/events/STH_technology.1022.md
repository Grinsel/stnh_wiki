# Plasma Torpedo Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1022`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1022](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Plasma Torpedo Technology Breakthrough (text key `STH_technology.1018.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `borg_room` ([image](https://www.stnewhorizons.org/pictures/borg_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

Opening transwarp communication protocol with Main Administrative Node...

Report from data archive T-105, located in sector A-19...

Title: Assimilated Technologies

Main Node. Accumulation of data resources in local archive has reached a key potential in the field of Plasma Warheads. Local network reports a 99.1% possibility of adapting this development for greater use in the Collective. However, resources are insufficient to pursue all avenue of development. Input is required in order to divest said resources. Comply.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**

## Options (4)

1. Can you provide more information?
2. Phased Plasma Torpedo
3. Enriched Plasma Torpedo
4. Ask again in six months.

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We must make a distinctive choice between these technological paths. Phased Plasma Torpedo: By selecting this specialisation, we adapt to focus their energies to develop plasma torpdoes that do more damage to enemy shields. Enriched Plasma Torpedo: By selecting this specialisation, we adapt to focus their energies to develop plasma torpedoes that have an enriched plasma charge, delivering a heavier payload to armour.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Phased Plasma Torpedo

Button text key: `STH_technology.1018.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Phased Plasma Torpedo

## Option 3 of 4: Enriched Plasma Torpedo

Button text key: `STH_technology.1018.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Enriched Plasma Torpedo

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1022](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) (`STH_technology.1022`)

## Triggered By (2)

Events that fire this event:

- [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md) - via its own effects (not a specific option)
- [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) (`STH_technology.1022`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) (`STH_technology.1022`) - from option 4

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md)
- depth 1: [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`)
- depth 1: [Anomalous Chronometric Signal](https://www.stnewhorizons.org/ai/events/STH_borg_story.250.md) (`STH_borg_story.250`)
- depth 1: [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1021.md) (`STH_technology.1021`)
- depth 1: [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) (`STH_technology.1022`) <- **this event**
- depth 1: [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) (`STH_technology.1023`)
- depth 2: [`STH_borg.6`](https://www.stnewhorizons.org/ai/events/STH_borg.6.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
