# STH_onaction.4000

- **Type:** Event
- **ID:** `STH_onaction.4000`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.4000](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.4000)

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

- Is a normal country
- Has researched **Mobile Air Defenses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - Has building **Mars Defense Perimeter** OR Has building **Fighter Hangar**
  - **If the following is true:**
    - **The owner:**
      - **Count Owned Army:**
        - **Where:**
          - Army Type: Suborbital Fighters
        - Count: fewer than 6
    - No ground combat
    - Has Orbital Bombardment: **no**
    - **None of the following:**
      - **Any Owned Pop Group:**
        - Has active modifier **Recently Conquered**
  - **Then do:**
    - **Create a new army:**
      - Name: Defensive Squadron
      - Species: Owner Species
      - Owner: Root
      - Type: Suborbital Fighters

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
