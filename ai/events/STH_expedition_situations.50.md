# Expedition to the Lembatta Cluster

- **Type:** Event
- **ID:** `STH_expedition_situations.50`
- **Listed in:** [Events > STH_expedition_situations](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-situations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_situations&selectedEvent=STH_expedition_situations.50](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_situations&selectedEvent=STH_expedition_situations.50)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_expedition_situations` (faction: generic, category: misc, 6 events)
- **Title:** Expedition to the Lembatta Cluster (text key `STH_expedition_situations.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `this`
- **Picture:** `sth_GFX_StarCluster` ([image](https://www.stnewhorizons.org/pictures/star_cluster.webp))
- **Source file:** `STH_expedition_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[This.GetName\] stands ready to join the ongoing expedition into the Lembatta Cluster to begin the survey mission across the cluster to chart the space and investigate the mysteries of this area of the galaxy.

## Description variant 2 of 2

The \[This.GetName\] stands at the gateway system to the Lembatta Cluster, ready to begin the expedition into the heart of the Cluster on behalf of the \[This.Owner.GetName\]. Over the course of the expedition new missions will be available and exciting content will unlock.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - Remember this as target *"solar_system_temp"*
- **The owner:**
  - **Export Modifier To Variable:**
    - Modifier: Survey Speed
    - Variable: Survey Speed
- **Export Modifier To Variable:**
  - Modifier: Survey Speed
  - Variable: Survey Speed
- **Subtract Variable:**
  - Which: Survey Speed
  - Value: Owner.Science Ship Survey Speed

## Options (2)

1. Join the Expedition.
2. Start the Expedition.

## Option 1 of 2: Join the Expedition.

Button text key: `STH_expedition_situations.50.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Any Situation:**
    - Is Situation Type: Expedition to the Lembatta Cluster

### Effects

- Set Event Locked: **yes**
- Set Expedition Lc Fleet Number: **yes**
- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Gain trait: **On an Expedition**
    - Set leader flag *"expedition_lc_fleet_leader"*
    - Set Expedition Lc Leader Number: **yes**
- ***Behind the scenes:***
  - Set variable *"expedition_ship_count"* = 1
  - Update Count Expedition Ships: **yes**

### Flags set

`expedition_lc_fleet_leader`

## Option 2 of 2: Start the Expedition.

Button text key: `STH_expedition_situations.50.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of the following:**
    - **Any Situation:**
      - Is Situation Type: Expedition to the Lembatta Cluster

### Effects

- Set Event Locked: **yes**
- Set Expedition Lc Fleet Number: **yes**
- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Gain trait: **On an Expedition**
    - Set leader flag *"expedition_lc_fleet_leader"*
    - Set Expedition Lc Leader Number: **yes**
- **The owner:**
  - Remove country flag *"lembatta_expedition_trained_survey_team"*
  - Remove country flag *"lembatta_expedition_advanced_survey_team"*
- **If the following is true:**
  - Set variable *"science_ship_survey_speed"* = \[object Object\]
- **Then do:**
  - **The owner:**
    - Set country flag *"lembatta_expedition_advanced_survey_team"*
- **Otherwise, if:**
  - Set variable *"science_ship_survey_speed"* = \[object Object\]
- **Then do:**
  - **The owner:**
    - Set country flag *"lembatta_expedition_trained_survey_team"*
- **The owner:**
  - **Start Situation:**
    - Type: Expedition to the Lembatta Cluster
    - **Target:** event_target:solar_system_temp
    - **Effect:**
      - ***Behind the scenes:***
        - Set variable *"expedition_ship_count"* = 1
        - Update Count Expedition Ships: **yes**
  - Trigger event [STH_lembatta.1](https://www.stnewhorizons.org/ai/events/STH_lembatta.1.md) after 5 days

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
if = {
    limit = {
        check_variable = {
            which = science_ship_survey_speed
            value > 0.24
        }
    }
    owner = {
        set_country_flag = lembatta_expedition_advanced_survey_team
    }
}
else_if = {
    limit = {
        check_variable = {
            which = science_ship_survey_speed
            value > 0.09
        }
    }
    owner = {
        set_country_flag = lembatta_expedition_trained_survey_team
    }
}
```

### Triggers events

- [The Acheron Signal](https://www.stnewhorizons.org/ai/events/STH_lembatta.1.md) (`STH_lembatta.1`)

### Flags set

`expedition_lc_fleet_leader`, `lembatta_expedition_advanced_survey_team`, `lembatta_expedition_trained_survey_team`

## Triggers (1)

Events this event fires:

- [The Acheron Signal](https://www.stnewhorizons.org/ai/events/STH_lembatta.1.md) (`STH_lembatta.1`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Expedition to the Lembatta Cluster](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.50.md) (`STH_expedition_situations.50`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Expedition to the Lembatta Cluster](https://www.stnewhorizons.org/ai/events/STH_expedition_situations.50.md) (`STH_expedition_situations.50`) <- **this event**
- depth 1: [The Acheron Signal](https://www.stnewhorizons.org/ai/events/STH_lembatta.1.md) (`STH_lembatta.1`)
- depth 2: [`STH_lembatta.100`](https://www.stnewhorizons.org/ai/events/STH_lembatta.100.md)

## Flags set by this event

`expedition_lc_fleet_leader`, `lembatta_expedition_advanced_survey_team`, `lembatta_expedition_trained_survey_team`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
