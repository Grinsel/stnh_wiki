# focus.95

- **Type:** Event
- **ID:** `focus.95`
- **Listed in:** [Events > focus](https://www.stnewhorizons.org/ai/events/groups/focus.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.95](https://www.stnewhorizons.org/events.html?namespace=focus&selectedEvent=focus.95)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `focus` (faction: generic, category: misc, 45 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `focus_events_1.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- **Not all of these:**
  - Country flag *"energy_storage_1000"* is set
  - Country flag *"mineral_storage_1000"* is set
  - Country flag *"food_storage_1000"* is set
  - Country flag *"consumer_goods_storage_1000"* is set
  - Country flag *"alloys_storage_1000"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"energy_storage_1000"* is set
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1000
- **Then do:**
  - Set country flag *"energy_storage_1000"*
- **If the following is true:**
  - **Not:** Country flag *"mineral_storage_1000"* is set
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at least 1000
- **Then do:**
  - Set country flag *"mineral_storage_1000"*
- **If the following is true:**
  - **Not:** Country flag *"food_storage_1000"* is set
  - **Resource Stockpile Compare:**
    - Resource: Food
    - Value: at least 1000
- **Then do:**
  - Set country flag *"food_storage_1000"*
- **If the following is true:**
  - **Not:** Country flag *"consumer_goods_storage_1000"* is set
  - **Resource Stockpile Compare:**
    - Resource: Supplies
    - Value: at least 1000
- **Then do:**
  - Set country flag *"consumer_goods_storage_1000"*
- **If the following is true:**
  - **Not:** Country flag *"alloys_storage_1000"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1000
- **Then do:**
  - Set country flag *"alloys_storage_1000"*

## Flags set by this event

`alloys_storage_1000`, `consumer_goods_storage_1000`, `energy_storage_1000`, `food_storage_1000`, `mineral_storage_1000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
