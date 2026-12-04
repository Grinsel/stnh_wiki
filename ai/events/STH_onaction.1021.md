# STH_onaction.1021

- **Type:** Event
- **ID:** `STH_onaction.1021`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1021](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Stnh Integration Transfer To
    - *@root = true*
  - **If the following is true:**
    - Has no owner
  - **Then do:**
    - Transfer ownership to: The root scope
  - Remove Carrier Flag: Stnh Integration Transfer To
  - *@root = true*
- **For every system:**
  - **Where:**
    - Star flag *"stnh_integration_transfer_to"* is set
    - *@root = true*
  - **If the following is true:**
    - starbase exists
  - **Then do:**
    - **Starbase:**
      - Transfer ownership to: The root scope
  - Remove star flag *"stnh_integration_transfer_to"*
  - *@root = true*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_subject_integrated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
