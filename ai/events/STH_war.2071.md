# STH_war.2071

- **Type:** Event
- **ID:** `STH_war.2071`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2071](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2071)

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

- Country flag *"sth_we_max_crisis_active"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any one of:**
    - Is at peace
    - **None of the following:**
      - **For any war where:**
        - **Any one of:**
          - Attacker War Exhaustion: more than 0.99
          - Defender War Exhaustion: more than 0.99
- **Then do:**
  - Remove country flag *"sth_we_max_crisis_active"*
  - Set variable *"sth_we_escalation_stage"* = 0
  - Remove modifier **"Political Strain"**
  - Remove modifier **"Civil Disruption"**
  - Remove modifier **"Legitimacy Crisis"**
- **Otherwise:**
  - Set variable *"sth_we_escalation_stage"* = 1
  - **If the following is true:**
    - Set variable *"sth_we_escalation_stage"* = \[object Object\]
  - **Then do:**
    - Apply modifier **"Legitimacy Crisis"** for 360 days
  - **Otherwise, if:**
    - Set variable *"sth_we_escalation_stage"* = \[object Object\]
  - **Then do:**
    - Apply modifier **"Civil Disruption"** for 360 days
  - Trigger event [STH_war.2071](https://www.stnewhorizons.org/ai/events/STH_war.2071.md) after 180 days

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
else = {
    change_variable = {
        which = sth_we_escalation_stage
        value = 1
    }
    if = {
        limit = {
            check_variable = {
                which = sth_we_escalation_stage
                value >= 3
            }
        }
        add_modifier = {
            modifier = em_we_legitimacy_crisis
            days = 360
        }
    }
    else_if = {
        limit = {
            check_variable = {
                which = sth_we_escalation_stage
                value >= 2
            }
        }
        add_modifier = {
            modifier = em_we_civil_disruption
            days = 360
        }
    }
    country_event = {
        id = STH_war.2071
        days = 180
    }
}
```

## Triggered By (2)

Events that fire this event:

- [`STH_war.2070`](https://www.stnewhorizons.org/ai/events/STH_war.2070.md) - via its own effects (not a specific option)
- [`STH_war.2071`](https://www.stnewhorizons.org/ai/events/STH_war.2071.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_war.2071`](https://www.stnewhorizons.org/ai/events/STH_war.2071.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_war.2070`](https://www.stnewhorizons.org/ai/events/STH_war.2070.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war.2070`](https://www.stnewhorizons.org/ai/events/STH_war.2070.md)
- depth 1: [`STH_war.2071`](https://www.stnewhorizons.org/ai/events/STH_war.2071.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
