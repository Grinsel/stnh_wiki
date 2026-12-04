# STH_onaction.1204

- **Type:** Event
- **ID:** `STH_onaction.1204`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1204](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1204)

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

- Years passed: at least 1
- Is a normal country

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - Is a colony
    - Is Under Colonization: **no**
    - Has Capital Building: **no**
  - **If the following is true:**
    - **The planet:**
      - Has Carrier Flag: Rura Penthe
  - **Then do:**
    - Repair Rura Penthe Capital: **yes**
  - **If the following is true:**
    - **The planet:**
      - Has Carrier Flag: Boreth Planet
  - **Then do:**
    - Repair Boreth Capital: **yes**
  - **If the following is true:**
    - **The planet:**
      - Has Carrier Flag: Pjem Planet
  - **Then do:**
    - Repair Pjem Capital: **yes**
  - **If the following is true:**
    - **The owner:**
      - Does not have a drone authority
    - **Any one of:**
      - Planet class is **Subcomplex**
      - **All of:**
        - Planet class is **Hunter's Lodge**
        - **The owner:**
          - **Not:** Country flag *"hirogen_hunters"* is set
  - **Then do:**
    - Build: **Orbital Post**
    - *Log: "STH_onaction.1204 \[This.GetName\] restored building_orbital_capital_1"*
  - **If the following is true:**
    - **The owner:**
      - Does not have a drone authority
    - Is Artificial Planet: **no**
    - **Not:** Has building **Field Headquarters**
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Rura Penthe
      - **The planet:**
        - Has Carrier Flag: Boreth Planet
      - **The planet:**
        - Has Carrier Flag: Pjem Planet
  - **Then do:**
    - **If the following is true:**
      - Has district **City**
    - **Then do:**
      - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - **If the following is true:**
      - Has district **Slums**
      - **None of the following:**
        - **The planet:**
          - Has Carrier Flag: Rura Penthe
    - **Then do:**
      - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - **If the following is true:**
      - Has district **Slums**
      - **The planet:**
        - Has Carrier Flag: Rura Penthe
    - **Then do:**
      - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - **If the following is true:**
      - Has district **Villages**
      - **Not:** Has active modifier **Religious Colony**
    - **Then do:**
      - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - **If the following is true:**
      - Has district **Villages**
      - Has active modifier **Religious Colony**
      - **The planet:**
        - Has Carrier Flag: Pjem Planet
    - **Then do:**
      - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - **If the following is true:**
      - Has district **Villages**
      - Has active modifier **Religious Colony**
      - **The planet:**
        - Has Carrier Flag: Boreth Planet
    - **Then do:**
      - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - **Otherwise:**
      - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - *Log: "STH_onaction.1204 \[This.GetName\] added building_colony_shelter"*
  - **If the following is true:**
    - The owner exists
    - **The owner:**
      - Does not have a drone authority
    - Is Artificial Planet: **yes**
  - **Then do:**
    - **If the following is true:**
      - Has district **Residential Area**
    - **Then do:**
      - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - **If the following is true:**
      - Has district **City**
    - **Then do:**
      - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - *Log: "STH_onaction.1204 \[This.GetName\] added building_orbital_capital_1"*
  - **If the following is true:**
    - **The owner:**
      - Is a Machine Empire
    - **Not:** Has building **Deployment Post**
  - **Then do:**
    - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - *Log: "STH_onaction.1204 \[This.GetName\] added building_deployment_post"*
  - **If the following is true:**
    - **The owner:**
      - Is an Assimilator empire
    - **None of these:**
      - Planet class is **Unicomplex Section**
      - Has building **Planetary Node Adjutant**
  - **Then do:**
    - Build: **Planetary Node Adjutant**
    - *Log: "STH_onaction.1204 \[This.GetName\] added building_borg_capital_1"*
  - **If the following is true:**
    - **The owner:**
      - Is an Assimilator empire
    - Planet class is **Unicomplex Section**
    - **Not:** Has building **Local Node**
  - **Then do:**
    - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - *Log: "STH_onaction.1204 \[This.GetName\] added building_borg_capital_2"*
  - **If the following is true:**
    - **The owner:**
      - Is Undine Empire: **yes**
    - **Not:** Has building **Local Planetary Hive**
  - **Then do:**
    - Build: **\[Object Object\],\[Object Object\],\[Object Object\]**
    - *Log: "STH_onaction.1204 \[This.GetName\] added building_undine_capital_1"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
