# STH_lembatta.165

- **Type:** Event
- **ID:** `STH_lembatta.165`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.165](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.165)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_lembatta_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"lembatta_five_year_mission_dispatched"* is set
  - Set variable *"expedition_ship_count"* = \[object Object\]
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Cluster Gateway
    - **Enable special project:**
      - Name: Lembatta Cluster 5 Year Mission
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_five_year_mission_dispatched"*

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
if = {
    limit = {
        NOT = {
            has_country_flag = lembatta_five_year_mission_dispatched
        }
        check_variable = {
            which = expedition_ship_count
            value < 5
        }
    }
    random_galaxy_planet = {
        limit = {
            has_carrier_flag = lembatta_cluster_gateway
        }
        enable_special_project = {
            name = LEMBATTA_1C_PROJECT
            location = this
            owner = root
        }
    }
    set_country_flag = lembatta_five_year_mission_dispatched
}
```

## Flags set by this event

`lembatta_five_year_mission_dispatched`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
