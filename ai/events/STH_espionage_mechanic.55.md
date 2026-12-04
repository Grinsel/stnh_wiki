# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.55`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.55](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.55.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

Our mission has been an unmitigated disaster, with our operative failing to infiltrate any of the cells and being publicly outed by a group of civilians. This will severely damage the reputation of the Tal Shiar and hamper any means to control the planet in the short-term.

We shall see what becomes of the agent...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_espionage_mechanic.55.testing"*
- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Talshiar Unrest Planet Agent Sent
  - Apply modifier **"Unrest (Xenophobe Attraction)"** for 600 days
  - Apply modifier **"Tal Shiar Discontent"** for 800 days
  - ***Behind the scenes:***
    - Remove planet flag *"talshiar_unrest_planet_agent_sent"*
    - Remove planet flag *"talshiar_unrest_planet"*
    - Set Carrier Flag: Talshiar Controlled Discontent

## Options (1)

1. Unacceptable.

## Option 1 of 1: Unacceptable.

Button text key: `STH_espionage_mechanic.55.a`

### Effects

- **Randomly choose one of:**
  - **10:**
    - Trigger event [STH_espionage_mechanic.57](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.57.md) after 2 days
  - **30:**
    - Trigger event [STH_espionage_mechanic.58](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.58.md) after 2 days
  - **30:**

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.57.md) (`STH_espionage_mechanic.57`)
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.58.md) (`STH_espionage_mechanic.58`)

## Triggers (2)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.57.md) (`STH_espionage_mechanic.57`) - from option 1
- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.58.md) (`STH_espionage_mechanic.58`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.55.md) (`STH_espionage_mechanic.55`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.55.md) (`STH_espionage_mechanic.55`) <- **this event**
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.57.md) (`STH_espionage_mechanic.57`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.58.md) (`STH_espionage_mechanic.58`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
