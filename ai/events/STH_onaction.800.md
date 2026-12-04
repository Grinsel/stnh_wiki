# STH_onaction.800

- **Type:** Event
- **ID:** `STH_onaction.800`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.800](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.800)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Ship flag *"preset_reg"* is set
- Ship class is **Colony Ship** OR Ship class is **Science Ship** OR Ship class is **Transport Ship** OR Ship class is **Construction Ship** OR Ship class is **Military Ship**
- The owner exists
- **The owner:**
  - **Any one of:**
    - Country flag *"united_earth"* is set
    - Country flag *"andorian_empire"* is set
    - Country flag *"tellarian_technocracy"* is set
    - Country flag *"confederacy_of_earth"* is set
    - Country flag *"terran_empire"* is set
    - Is a Vulcan story empire
    - Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - Graphical Culture: In Federation
  - Ship class is **Colony Ship** OR Ship class is **Science Ship** OR Ship class is **Transport Ship** OR Ship class is **Construction Ship**
- **Then do:**
  - Set Ship Registry: **yes**
- **If the following is true:**
  - **The owner:**
    - Is a Vulcan story empire
- **Then do:**
  - Set Ship Vs Registry: **yes**
- **If the following is true:**
  - **The owner:**
    - Country flag *"andorian_empire"* is set
- **Then do:**
  - Set Ship At Registry: **yes**
- **If the following is true:**
  - **The owner:**
    - Country flag *"tellarian_technocracy"* is set
- **Then do:**
  - Set Ship Tnr Registry: **yes**
- **If the following is true:**
  - **The owner:**
    - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - Set Ship Registry: **yes**
- **If the following is true:**
  - **The owner:**
    - Country flag *"terran_empire"* is set
- **Then do:**
  - Set Ship Registry: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
