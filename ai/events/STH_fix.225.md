# STH_fix.225

- **Type:** Event
- **ID:** `STH_fix.225`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.225](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.225)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"hirogen_hunters"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Galaxy Planet:**
  - **Where:**
    - Planet class is **Hunter's Lodge**
    - **None of these:**
      - Has Carrier Flag: Planet Jaars Lodge
      - **The planet:**
        - Has Carrier Flag: Planet Karrs Lodge
      - **The planet:**
        - Has Carrier Flag: Planet Idrin Lodge
  - **Create Pop Group:**
    - Species: Event Target:HirogenSpecies
    - `size = 300`
  - **If the following is true:**
    - **Not:** Has building **Orbital Post**
  - **Then do:**
    - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
