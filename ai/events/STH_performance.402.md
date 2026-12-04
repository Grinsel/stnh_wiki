# STH_performance.402

- **Type:** Event
- **ID:** `STH_performance.402`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.402](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.402)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_perf_pop_refresh_cooldown"* is set
- **For any owned planet where:**
  - Is a colony
  - **Any one of:**
    - **The planet:**
      - Has Carrier Flag: Sth Auto Migrate Colony Too New
    - Num Unemployed: more than 0
    - **The planet:**
      - Has Carrier Flag: Sth Any Unemployed

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_perf_pop_refresh_cooldown"* (30 days)
- **For every owned planet:**
  - **Where:**
    - Is a colony
    - **Any one of:**
      - **The planet:**
        - Has Carrier Flag: Sth Auto Migrate Colony Too New
      - Num Unemployed: more than 0
      - **The planet:**
        - Has Carrier Flag: Sth Any Unemployed
  - **If the following is true:**
    - Num Unemployed: more than 0
  - **Then do:**
    - **If the following is true:**
      - **The planet:**
        - Has Carrier Flag: Sth Any Unemployed
    - **Then do:**
      - **Every Owned Pop Group:**
        - **Where:**
          - Is Unemployed: OR Has Pop Group Flag: Pop Group Unemployed
        - **If the following is true:**
          - Is Unemployed: **yes**
        - **Then do:**
          - **If the following is true:**
            - **Not:** Has Pop Group Flag: Pop Group Unemployed
          - **Then do:**
            - Set Pop Group Flag: Pop Group Unemployed
        - **Otherwise:**
          - Remove Pop Group Flag: Pop Group Unemployed
    - **Otherwise:**
      - **The planet:**
        - Set Carrier Flag: Sth Any Unemployed
      - **Every Owned Pop Group:**
        - **Where:**
          - Is Unemployed: **yes**
        - **If the following is true:**
          - **Not:** Has Pop Group Flag: Pop Group Unemployed
        - **Then do:**
          - Set Pop Group Flag: Pop Group Unemployed
  - **Otherwise:**
    - **If the following is true:**
      - **The planet:**
        - Has Carrier Flag: Sth Any Unemployed
    - **Then do:**
      - **The planet:**
        - Remove planet flag *"sth_any_unemployed"*
      - **Every Owned Pop Group:**
        - **Where:**
          - Has Pop Group Flag: Pop Group Unemployed
        - Remove Pop Group Flag: Pop Group Unemployed

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`sth_perf_pop_refresh_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
