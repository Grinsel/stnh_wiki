# grand_archive.4200

- **Type:** Event
- **ID:** `grand_archive.4200`
- **Listed in:** [Events > grand_archive](https://www.stnewhorizons.org/ai/events/groups/grand-archive.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4200](https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `grand_archive` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `grand_archive_events.txt`

## Trigger Conditions

The event can only fire if:

- Has adopted tradition **Archivism Traditions Finished**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove modifier **"Archivism Traditions Finished"**
- Set variable *"num_completed_collections"* = 0
- **If the following is true:**
  - **Count Exhibit:**
    - **Where:**
      - Is Exhibit Active: **yes**
      - Is Specimen Category: Xeno Geology
    - Count: at least 9
- **Then do:**
  - Set variable *"num_completed_collections"* = 1
- **If the following is true:**
  - **Count Exhibit:**
    - **Where:**
      - Is Exhibit Active: **yes**
      - Is Specimen Category: Aesthetic Wonder
    - Count: at least 9
- **Then do:**
  - Set variable *"num_completed_collections"* = 1
- **If the following is true:**
  - **Count Exhibit:**
    - **Where:**
      - Is Exhibit Active: **yes**
      - Is Specimen Category: Historical Item
    - Count: at least 9
- **Then do:**
  - Set variable *"num_completed_collections"* = 1
- **If the following is true:**
  - Set variable *"num_completed_collections"* = \[object Object\]
- **Then do:**
  - Apply modifier **"Archivism Traditions Finished"** for mult: num_completed_collections

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
if = {
    limit = {
        check_variable = {
            which = num_completed_collections
            value > 0
        }
    }
    add_modifier = {
        modifier = archivism_finisher_collection_modifier
        mult = num_completed_collections
    }
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_exhibit_unlocked`
- `on_specimen_acquired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
