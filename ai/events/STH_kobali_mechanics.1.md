# STH_kobali_mechanics.1

- **Type:** Event
- **ID:** `STH_kobali_mechanics.1`
- **Listed in:** [Events > STH_kobali_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-kobali-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kobali_mechanics&selectedEvent=STH_kobali_mechanics.1](https://www.stnewhorizons.org/events.html?namespace=STH_kobali_mechanics&selectedEvent=STH_kobali_mechanics.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kobali_mechanics` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_kobali_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"kobali_republic"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - Is a colony
    - **Any Owned Pop Job:**
      - Has Job Type: Healthcare
    - **Any Owned Pop Group:**
      - **Not:** Species class is **Necroid**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Necroid**
    - **The species:**
      - Remember this as target *"kobaliTemp"*
  - **Randomly choose one of:**
    - **50:**
      - **Random Owned Pop Group:**
        - **Where:**
          - **Not:** Species class is **Necroid**
        - **The species:**
          - Remember this as target *"oldSpecies"*
        - Change Species: Event Target:KobaliTemp
        - Kobali Convert Message: **yes**
    - **0:**
      - **Modifier:**
        - `add = 50`
        - **The owner:**
          - **Not:** Has researched **Necrotic Tissue Revitalisation**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
