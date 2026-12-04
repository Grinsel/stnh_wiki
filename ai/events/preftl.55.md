# preftl.55

- **Type:** Event
- **ID:** `preftl.55`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.55](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.55)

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

- Last Changed Policy: Interference
- Has policy: *"interference_not_allowed"* OR Has policy: *"interference_subtle"* OR Has policy: *"interference_aggressive"*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has policy: *"interference_not_allowed"* OR Has policy: *"interference_aggressive"*
- **Then do:**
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
  - **Every Envoy:**
    - **Where:**
      - **Any one of:**
        - **Has Envoy Task:**
          - Task: Improve Relations
        - **Has Envoy Task:**
          - Task: Harm Relations
      - envoy_location_country exists
      - **Envoy Location Country:**
        - Is a primitive civilization
    - Unassign leader
- **Otherwise:**
  - **Every Pre Ftl Within Border:**
    - **Where:**
      - +100 Has Awareness
    - **Clear Relations:**
      - **Target:** root
      - **Relations:**
        - is_under_open_technological_enlightenment
    - Remove country flag *"open_technological_enlightenment_pact"*
    - Remove country flag *"started_enlightening_from_ancient_era"*
- **If the following is true:**
  - Has policy: *"interference_not_allowed"*
- **Then do:**
  - **Every Envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Spy Network
      - envoy_location_country exists
      - **Envoy Location Country:**
        - Is a primitive civilization
    - Unassign leader

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
