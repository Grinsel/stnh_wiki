# enclave.2070

- **Type:** Event
- **ID:** `enclave.2070`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2070](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2070)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `overlord_enclaves_events.txt`

## Trigger Conditions

The event can only fire if:

- **For any owned fleet where:**
  - Is Leased: **no**
  - The star system exists
  - **The star system:**
    - **None of the following:**
      - **For any ship in system where:**
        - Ship size is **Mercenary Starbase**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Ship size is **Mercenary Starbase**
  - Remember this as target *"mercenary_enclave_station"*
- **If the following is true:**
  - Target "mercenary enclave station" exists
- **Then do:**
  - **Ordered Controlled Fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - Is Leased: **no**
    - +0 Position
    - Order By: Trigger:Fleet Power
    - **Auto Follow Fleet:**
      - **Target:** event_target:mercenary_enclave_station

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
