# STH_MirrorUniverse_event.2

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.2`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_MirrorUniverse_events.txt`

## Trigger Conditions

The event can only fire if:

- Sth Mirror Maps: **yes**
- Has Tng Era Mirror Scenario: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"terran_empire"* is set
  - **The source:**
    - **None of these:**
      - Country flag *"vulcan_high_command"* is set
      - Country flag *"vulcan_rebellion"* is set
      - Country flag *"andorian_empire"* is set
      - Country flag *"andorian_rebellion"* is set
      - Country flag *"tellarian_technocracy"* is set
      - Country flag *"tellarite_rebellion"* is set
- **Then do:**
  - Apply opinion modifier *"opinion_terran_to_neighbours"* towards The source
- **If the following is true:**
  - **None of these:**
    - Country flag *"vulcan_high_command"* is set
    - Country flag *"vulcan_rebellion"* is set
    - Country flag *"andorian_empire"* is set
    - Country flag *"andorian_rebellion"* is set
    - Country flag *"tellarian_technocracy"* is set
    - Country flag *"tellarite_rebellion"* is set
    - Country flag *"denobulan_unity"* is set
  - **The source:**
    - Country flag *"terran_empire"* is set
- **Then do:**
  - Apply opinion modifier *"opinion_terran_from_neighbours"* towards The source
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Earth
  - Remove deposit: **Paris**
  - Remove deposit: **Burgundy Vineyards**
  - Remove deposit: **Millennium Gate**
  - Remove deposit: **San Francisco**
  - Remove deposit: **Ural Mountains**
  - Remove deposit: **Yosemite**
  - Remove deposit: **Mojave**
  - Remove deposit: **Cambridge**
  - Remove deposit: **Ruins of Shanghai**
  - Remove deposit: **Wasteland of Rio de Janeiro**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_pre_communications_established`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
