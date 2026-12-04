# STH_war.2050

- **Type:** Event
- **ID:** `STH_war.2050`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2050](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Is at war
- Is AI-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random System Within Border:**
  - **Where:**
    - **Any Neighbor System:**
      - The owner exists
      - **The owner:**
        - Is at war with The root scope
  - **Random System Planet:**
    - **Where:**
      - Is Star: **no**
    - Remember this as target *"target_loction_1"*
    - Set planet flag *"target_loction_1"* (1 days)
- **If the following is true:**
  - **For any owned planet where:**
    - Has Carrier Flag: Target Loction 1
- **Then do:**
  - Remember this as target *"target_loction_1"*
- **Otherwise:**
  - **Random Controlled Planet:**
    - **Where:**
      - Is not a colony
    - Remember this as target *"target_loction_1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - Is Fleet Idle: **yes**
    - Is Being Repaired: **no**
    - +1 Has Hp Percentage
    - Is Upgrading: **no**
  - **If the following is true:**
    - Target "target loction 1" exists
  - **Then do:**
    - **Auto Move To Planet:**
      - **Target:** event_target:target_loction_1
      - Clear Auto Move On Arrival: **yes**

## Flags set by this event

`target_loction_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
