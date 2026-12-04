# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.54`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.54](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.54)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.54.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

The mission was completed to an acceptable standard and we have restored a degree of control to the situation on \[talshiar_unrest_planet.getName\].

The operative was able to infiltrate much of the organization, but the ringleaders escaped. Thankfully this is enough for our ground forces to make a number of key arrests and "disappearances".

This should remind the population of what actions are in their best interests...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_espionage_mechanic.54.testing"*
- **Random Controlled Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Talshiar Unrest Planet Agent Sent
  - Remove modifier **"Unrest (Authoritarian Attraction)"**
  - Remove modifier **"Unrest (Egalitarian Attraction)"**
  - Remove modifier **"Unrest (Militarist Attraction)"**
  - Remove modifier **"Unrest (Pacifist Attraction)"**
  - Close Branch Office: **yes**
  - Apply modifier **"Minimal Counterintelligence"** for 1000 days
  - Apply modifier **"Tal Shiar Presence"** for 800 days
  - ***Behind the scenes:***
    - Remove planet flag *"talshiar_unrest_planet_agent_sent"*
    - Remove planet flag *"talshiar_unrest_planet"*
    - Set Carrier Flag: Talshiar Controlled Pop

## Options (1)

1. Acceptable.

## Option 1 of 1: Acceptable.

Button text key: `STH_espionage_mechanic.54.a`

### Effects

- **Target "sth talshiar agent unrest":**
  - +100 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
