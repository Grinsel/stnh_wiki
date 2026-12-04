# A Singular Fate

- **Type:** Event
- **ID:** `preftl.2165`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2165](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2165)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** A Singular Fate (text key `preftl.2165.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:singularity_planet`
- **Picture:** `GFX_evt_overgrown_city` ([image](https://www.stnewhorizons.org/pictures/overgrown_city.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The situation we have been monitoring has come to an abrupt conclusion.

The only constant in the universe is change. For good or ill, it is only a matter of time before some new development arises.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "singularity planet":**
  - Remove modifier **"Exponential Growth"**
  - Remove modifier **"Exponential Growth"**
  - Remove modifier **"Austerity Plan"**
  - Remove modifier **"Research Boom"**
  - **If the following is true:**
    - Has Observation Outpost: **yes**
  - **Then do:**
    - **Observation Outpost:**
      - Set Event Locked: **no**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `UNDERSTOOD`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Target "singularity planet.owner":**
  - Remove country flag *"had_observation_situation"*
  - Set country flag *"had_observation_situation"* (7200 days)

## Flags set by this event

`had_observation_situation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
