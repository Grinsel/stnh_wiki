# grand_archive.4210

- **Type:** Event
- **ID:** `grand_archive.4210`
- **Listed in:** [Events > grand_archive](https://www.stnewhorizons.org/ai/events/groups/grand-archive.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4210](https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4210)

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

- Has adopted tradition **Expert Negotiation**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Export Trigger Value To Variable:**
  - Trigger: Count Exhibit
  - **Parameters:**
    - **Where:**
      - Is Exhibit Active: **yes**
  - Variable: Specimen In Exhibition Count
- **If the following is true:**
  - Is homicidal
- **Then do:**
  - Remove modifier **"Galactic Reaping"**
  - **If the following is true:**
    - Set variable *"specimen_in_exhibition_count"* = \[object Object\]
  - **Then do:**
    - Apply modifier **"Galactic Reaping"** for mult: specimen_in_exhibition_count
- **Otherwise:**
  - Remove modifier **"Expert Negotiation"**
  - **If the following is true:**
    - Set variable *"specimen_in_exhibition_count"* = \[object Object\]
  - **Then do:**
    - Apply modifier **"Expert Negotiation"** for mult: specimen_in_exhibition_count

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
if = {
    limit = {
        is_homicidal = yes
    }
    remove_modifier = archivism_expert_negociation_homicidal_modifier
    if = {
        limit = {
            check_variable = {
                which = specimen_in_exhibition_count
                value > 0
            }
        }
        add_modifier = {
            modifier = archivism_expert_negociation_homicidal_modifier
            mult = specimen_in_exhibition_count
        }
    }
}
else = {
    remove_modifier = archivism_expert_negociation_modifier
    if = {
        limit = {
            check_variable = {
                which = specimen_in_exhibition_count
                value > 0
            }
        }
        add_modifier = {
            modifier = archivism_expert_negociation_modifier
            mult = specimen_in_exhibition_count
        }
    }
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_exhibit_unlocked`
- `on_specimen_acquired`
- `on_specimen_sold`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
