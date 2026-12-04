# preftl.60

- **Type:** Event
- **ID:** `preftl.60`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.60](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Last Changed Policy: Enlightenment
- Has policy: *"enlightenment_covert_only"* OR Has policy: *"enlightenment_not_allowed"*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Pre Ftl Within Border:**
  - **Where:**
    - +100 Has Awareness
  - **Clear Relations:**
    - **Target:** root
    - **Relations:**
      - is_under_societal_enlightenment
      - is_under_open_technological_enlightenment
      - has_pre_ftl_trade
  - Remove country flag *"preftl_societal_enlightenment_pact"*
  - Remove country flag *"preftl_societal_enlightenment_pact_with"*
  - *@root = true*
  - Remove country flag *"open_technological_enlightenment_pact"*
  - Remove country flag *"started_enlightening_from_ancient_era"*
  - **The capital planet -> Observation Outpost:**
    - Remove modifier **"Trade Pact"**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
