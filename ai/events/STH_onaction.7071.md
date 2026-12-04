# STH_onaction.7071

- **Type:** Event
- **ID:** `STH_onaction.7071`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7071](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7071)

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

- Is AI-controlled
- Is a normal country
- **Not:** Country flag *"sth_ai_fortress_zone_cleanup_done"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_ai_fortress_zone_cleanup_done"*
- **If the following is true:**
  - **For any owned planet where:**
    - Is a colony
    - **Num Zones:**
      - Type: Military Defenses
      - Value: more than 1
- **Then do:**
  - *Log: "STH_onaction.7071 - AI fortress-zone duplicate cleanup pass"*
  - **For every owned planet:**
    - **Where:**
      - Is a colony
      - **Num Zones:**
        - Type: Military Defenses
        - Value: more than 1
    - **Remove Zone:**
      - District: City
      - Zone: Military Defenses
      - All: **yes**
    - **Remove Zone:**
      - District: Domed City
      - Zone: Military Defenses
      - All: **yes**
    - **Remove Zone:**
      - District: Underground City
      - Zone: Military Defenses
      - All: **yes**
    - **Remove Zone:**
      - District: Slums
      - Zone: Military Defenses
      - All: **yes**
    - **Remove Zone:**
      - District: Villages
      - Zone: Military Defenses
      - All: **yes**
    - **Remove Zone:**
      - District: Residential Area
      - Zone: Military Defenses
      - All: **yes**
    - **Remove Zone:**
      - District: Central Nexus
      - Zone: Military Defenses
      - All: **yes**
    - **Remove Zone:**
      - District: Drone Hive
      - Zone: Military Defenses
      - All: **yes**
    - **Remove Zone:**
      - District: Hive Bio Dwelling
      - Zone: Military Defenses
      - All: **yes**
    - **Remove Zone:**
      - District: The Great Link
      - Zone: Military Defenses
      - All: **yes**
    - **If the following is true:**
      - Has district **City**
    - **Then do:**
      - **Add Zone:**
        - District: City
        - Zone: Military Defenses
        - +2 Zone Slot
        - Replace: **yes**
    - **Otherwise, if:**
      - Has district **Domed City**
    - **Then do:**
      - **Add Zone:**
        - District: Domed City
        - Zone: Military Defenses
        - +2 Zone Slot
        - Replace: **yes**
    - **Otherwise, if:**
      - Has district **Underground City**
    - **Then do:**
      - **Add Zone:**
        - District: Underground City
        - Zone: Military Defenses
        - +2 Zone Slot
        - Replace: **yes**
    - **Otherwise, if:**
      - Has district **Slums**
    - **Then do:**
      - **Add Zone:**
        - District: Slums
        - Zone: Military Defenses
        - +2 Zone Slot
        - Replace: **yes**
    - **Otherwise, if:**
      - Has district **Villages**
    - **Then do:**
      - **Add Zone:**
        - District: Villages
        - Zone: Military Defenses
        - +2 Zone Slot
        - Replace: **yes**
    - **Otherwise, if:**
      - Has district **Residential Area**
    - **Then do:**
      - **Add Zone:**
        - District: Residential Area
        - Zone: Military Defenses
        - +3 Zone Slot
        - Replace: **yes**
    - **Otherwise, if:**
      - Has district **Central Nexus**
    - **Then do:**
      - **Add Zone:**
        - District: Central Nexus
        - Zone: Military Defenses
        - +2 Zone Slot
        - Replace: **yes**
    - **Otherwise, if:**
      - Has district **Drone Hive**
    - **Then do:**
      - **Add Zone:**
        - District: Drone Hive
        - Zone: Military Defenses
        - +3 Zone Slot
        - Replace: **yes**
    - **Otherwise, if:**
      - Has district **Hive Bio Dwelling**
    - **Then do:**
      - **Add Zone:**
        - District: Hive Bio Dwelling
        - Zone: Military Defenses
        - +2 Zone Slot
        - Replace: **yes**
    - **Otherwise, if:**
      - Has district **The Great Link**
    - **Then do:**
      - **Add Zone:**
        - District: The Great Link
        - Zone: Military Defenses
        - +2 Zone Slot
        - Replace: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`sth_ai_fortress_zone_cleanup_done`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
