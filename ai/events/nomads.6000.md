# nomads.6000

- **Type:** Event
- **ID:** `nomads.6000`
- **Listed in:** [Events > nomads](https://www.stnewhorizons.org/ai/events/groups/nomads.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.6000](https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.6000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nomads` (faction: generic, category: misc, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_events_1.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"no_contract_event_allowed"* is set
- The source's source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **18:**
    - **Modifier:**
      - Country flag *"recent_contract_event_check"* is set
      - `factor = 10`
  - **2:**
    - **The source's source:**
      - Remember this as target *"contract_issuer"*
    - **The source (3rd level):**
      - Remember this as target *"contract_system"*
    - **Random Owned Contract:**
      - **Where:**
        - **Issuer:**
          - Is the same as Target "contract issuer"
      - Remember this as target *"ongoing_contract"*

## After Effects

Executed after the player has picked an option (whichever it is):

- Set country flag *"recent_contract_event_check"* (360 days)

## Flags set by this event

`recent_contract_event_check`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
