# grand_archive.4000

- **Type:** Event
- **ID:** `grand_archive.4000`
- **Listed in:** [Events > grand_archive](https://www.stnewhorizons.org/ai/events/groups/grand-archive.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4000](https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4000)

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

- Has Grand Archive Dlc: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Depending on:**
  - Trigger: Is Last Acquired Specimen Rarity
  - **Rare:**
    - **Create Message:**
      - Type: MESSAGE SPECIMEN ACQUIRED
      - `days = 5`
      - **Variable:**
        - Key: Border
        - Value: GFX Border Rare
  - **Epic:**
    - **Create Message:**
      - Type: MESSAGE SPECIMEN ACQUIRED
      - `days = 5`
      - **Variable:**
        - Key: Border
        - Value: GFX Border Veteran
  - **Exceptional:**
    - **Create Message:**
      - Type: MESSAGE SPECIMEN ACQUIRED
      - `days = 5`
      - **Variable:**
        - Key: Border
        - Value: GFX Border Legendary
  - **Fail text:**
    - **Create Message:**
      - Type: MESSAGE SPECIMEN ACQUIRED
      - `days = 5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
