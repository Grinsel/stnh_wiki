# Anti-Proton Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1021`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1021](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Anti-Proton Technology Breakthrough (text key `STH_technology.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `borg_room` ([image](https://www.stnewhorizons.org/pictures/borg_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

Opening transwarp communication protocol with Main Administrative Node...

Report from data archive T-45, located in sector B-6...

Title: Assimilated Technologies

Main Node. Accumulation of data resources in local archive has reached a key potential in the field of Anti-matter based Space-to-space weaponry. Local network reports a 98.9% possibility of adapting this development for greater use in the Collective. However, resources are insufficient to pursue all avenue of development. Input is required in order to divest said resources. Comply.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**

## Options (3)

1. Can you provide more information?
2. Anti-Photon Beams
3. Tunneling Proton Beams

## Option 1 of 3: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Accumulation of data resources in local archive has reached a key potential in the field of Anti-matter based Space-to-space weaponry. Local network reports a 98.9% possibility of adapting this development for greater use in the Collective. However, each development is mutually exclusive from each other. Input is required in order to divest said resources. Anti-Photon Beam: Initially calculated as imperfect laser weaponry, recent species assimilation has uncovered that they cause exotic damage that can pierce shielding. Tunneling Proton Beam: Harnessing the expertise in quantum theory assimilated from recent species, we are capable of producing a highly compressed tunneling beam of protons that can cause a great deal of armour penetration.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 3: Anti-Photon Beams

Button text key: `STH_technology.1006.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Antiphoton Beam

## Option 3 of 3: Tunneling Proton Beams

Button text key: `STH_technology.1006.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Tunneling Proton Beam

## Triggered By (1)

Events that fire this event:

- [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md)
- depth 1: [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`)
- depth 1: [Anomalous Chronometric Signal](https://www.stnewhorizons.org/ai/events/STH_borg_story.250.md) (`STH_borg_story.250`)
- depth 1: [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1021.md) (`STH_technology.1021`) <- **this event**
- depth 1: [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) (`STH_technology.1022`)
- depth 1: [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) (`STH_technology.1023`)
- depth 2: [`STH_borg.6`](https://www.stnewhorizons.org/ai/events/STH_borg.6.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
