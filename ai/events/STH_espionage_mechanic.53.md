# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.53`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.53](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

As predicted the mission has been an outstanding success. Our agent was able to infiltrate the organization causing unrest within the major cities, and once the ringleaders were identified it was only a matter of time before the whole operation was dismantled and our security forces were able to clean up the rest of the malcontents.

A few public executions to remind the population that the Romulan government sees and knows all.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_espionage_mechanic.53.testing"*
- **Random Controlled Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Talshiar Unrest Planet Agent Sent
  - Remove modifier **"Unrest (Authoritarian Attraction)"**
  - Remove modifier **"Unrest (Egalitarian Attraction)"**
  - Remove modifier **"Unrest (Militarist Attraction)"**
  - Remove modifier **"Unrest (Pacifist Attraction)"**
  - Close Branch Office: **yes**
  - Apply modifier **"Intensive Counterintelligence"** for 1000 days
  - Apply modifier **"Tal Shiar Presence"** for 1000 days
  - ***Behind the scenes:***
    - **The planet:**
      - Remove planet flag *"talshiar_unrest_planet_agent_sent"*
    - Remove planet flag *"talshiar_unrest_planet"*
    - **The planet:**
      - Set Carrier Flag: Talshiar Controlled Pop

## Options (1)

1. Well done.

## Option 1 of 1: Well done.

Button text key: `STH_espionage_mechanic.53.a`

### Effects

- **Very Small Scaling Research Reward:**
  - Research Type: Engineering Research
- **Target "sth talshiar agent unrest":**
  - +500 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
