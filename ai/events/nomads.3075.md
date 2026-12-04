# Nomadic Contracts

- **Type:** Event
- **ID:** `nomads.3075`
- **Listed in:** [Events > nomads](https://www.stnewhorizons.org/ai/events/groups/nomads.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.3075](https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.3075)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nomads` (faction: generic, category: misc, 10 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `nomads.3075.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_events_1.txt`

## Trigger Conditions

The event can only fire if:

- **The source's source:**
  - Has War Flag: Nomad Mercs

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - **Every War Participant:**
    - **Where:**
      - Country flag *"war"* is set
      - *@fromfrom = true*
      - **None of the following:**
        - **For any war where:**
          - **Not:** Is the same as The source's source
          - **Any War Participant:**
            - Country flag *"hired_nomad_merc"* is set
            - *@prevprev = true*
    - Remove modifier **"Under Contract"**
    - **For every country:**
      - **Where:**
        - Country flag *"hired_nomad_merc"* is set
        - *@prev = true*
      - Remove country flag *"hired_nomad_merc"*
      - *@prev = true*
      - Remove country flag *"join_war_contract_active"*
  - **Every War Participant:**
    - Remove country flag *"war"*
    - *@fromfrom = true*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_end_trade_deal`
- `on_war_participant_leaves_early`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
