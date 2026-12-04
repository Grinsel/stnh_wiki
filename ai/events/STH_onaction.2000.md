# STH_onaction.2000

- **Type:** Event
- **ID:** `STH_onaction.2000`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.2000](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- FROM exists
- **Any one of:**
  - **Any Owned Pop Group:**
    - Species class is **Cybernetic**
  - **Any Owned Pop Group:**
    - Species class is **Machine**
  - **Any Owned Pop Group:**
    - Species class is **Machine**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Country flag *"pralor_auxiliary"* is set
  - Country flag *"cravic_imperative"* is set
  - Country flag *"the_dominion"* is set
  - Country flag *"bynar_domains"* is set
  - Country flag *"illyrian_meritocracy"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **If the following is true:**
    - **The species:**
      - Has trait **Chromodynamic Reactor**
    - Leader Class: Scientist OR Leader Class: Commander OR Leader Class: Official OR Leader Class: Legendary Leader
  - **Then do:**
    - Gain trait: **Chromodynamic Reactor**
- **The source:**
  - **If the following is true:**
    - **The species:**
      - Has trait **Synaptic Processors**
    - Leader Class: Scientist OR Leader Class: Commander OR Leader Class: Official OR Leader Class: Legendary Leader
  - **Then do:**
    - Gain trait: **Synaptic Processors**
- **The source:**
  - **If the following is true:**
    - **The species:**
      - Has trait **Shapeshifter**
    - Leader Class: Scientist OR Leader Class: Commander OR Leader Class: Official OR Leader Class: Legendary Leader
  - **Then do:**
    - Gain trait: **Shapeshifter**
- **The source:**
  - **If the following is true:**
    - **The species:**
      - Species class is **Humanoid**
    - Leader Class: Scientist OR Leader Class: Commander OR Leader Class: Official OR Leader Class: Legendary Leader
  - **Then do:**
    - Gain trait: **Genetically Augmented**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
