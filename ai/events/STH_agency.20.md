# STH_agency.20

- **Type:** Event
- **ID:** `STH_agency.20`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.20](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_agency_events.txt`

## Trigger Conditions

The event can only fire if:

- Target "interspecies medical exchange" exists
- Country flag *"IME_member"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name:
  - Skill:
  - **Traits:**
    - Trait: Medical Consultant
- **The newly created leader:**
  - Set Secondment Flags: **yes**
  - Set leader flag *"IME_Loaned_From:@root"*
  - Set leader flag *"IME_exchange"*
  - Remember this as target *"loanToIMELeader"*
- **Target "interspecies medical exchange":**
  - **Clone a leader:**
    - Class: Scientist
    - **Target:** event_target:loanToIMELeader
    - **Effect:**
      - **Target "loanToIMELeader":**
        - **Kill leader:**
          - Show Notification: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`IME_exchange`, `IME_Loaned_From:@root`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
