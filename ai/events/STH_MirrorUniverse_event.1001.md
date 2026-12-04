# STH_MirrorUniverse_event.1001

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.1001`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.1001](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_MirrorUniverse_events.txt`

## Trigger Conditions

The event can only fire if:

- Sth Mirror Maps: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Sth Mirror Maps: **yes**
    - Is a normal country
  - Remember this as target *"tempCountry"*
  - **The capital planet:**
    - **If the following is true:**
      - **None of the following:**
        - **The star system:**
          - starbase exists
    - **Then do:**
      - **The star system:**
        - **Create Starbase:**
          - Size: Outpost
          - Owner: Event Target:TempCountry
    - **The star system:**
      - **Starbase:**
        - **If the following is true:**
          - Has Starbase Size: fewer than starbase_starport
        - **Then do:**
          - Set starbase size: **Starbase (Level I)**
          - **Target "tempCountry":**
            - **The capital planet:**
              - **Starbase:**
                - **Set starbase module:**
                  - +1 Slot
                  - Module: Shipyard
                - **Set Starbase Building:**
                  - +1 Slot
                  - Building: Crew Quarters
  - **For every owned planet:**
    - **Where:**
      - **None of the following:**
        - **The star system:**
          - starbase exists
    - **The star system:**
      - **Create Starbase:**
        - Size: Outpost
        - Owner: Event Target:TempCountry

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
