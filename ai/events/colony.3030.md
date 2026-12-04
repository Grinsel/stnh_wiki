# colony.3030

- **Type:** Event
- **ID:** `colony.3030`
- **Listed in:** [Events > colony_mod](https://www.stnewhorizons.org/ai/events/groups/colony-mod.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony_mod&selectedEvent=colony.3030](https://www.stnewhorizons.org/events.html?namespace=colony_mod&selectedEvent=colony.3030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony_mod` (faction: generic, category: colony, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `colony_events_3.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"dportal_trader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Dportal Trader
  - Remember this as target *"dportal_trade_planet"*
- **Target "dportal trade planet":**
  - **If the following is true:**
    - Has active modifier **Inter-Dimensional Trade**
  - **Then do:**
    - **Randomly choose one of:**
      - **100:**
      - **10:**
        - **Carrier Event:**
          - Id: Colony.3031
      - **10:**
        - **Carrier Event:**
          - Id: Colony.3032
  - **Otherwise, if:**
    - Has active modifier **Reduced Inter-Dimensional Trade**
  - **Then do:**
    - **Randomly choose one of:**
      - **20:**
      - **20:**
        - **Carrier Event:**
          - Id: Colony.3031
      - **10:**
        - **Carrier Event:**
          - Id: Colony.3032
  - **Otherwise, if:**
    - Has active modifier **Booming Inter-Dimensional Trade**
  - **Then do:**
    - **Randomly choose one of:**
      - **40:**
      - **10:**
        - **Carrier Event:**
          - Id: Colony.3031
      - **20:**
        - **Carrier Event:**
          - Id: Colony.3032

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
