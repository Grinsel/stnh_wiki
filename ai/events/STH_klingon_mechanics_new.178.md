# STH_klingon_mechanics_new.178

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.178`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.178](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.178)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics2.txt`

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**
- Is player-controlled
- **Not:** Country flag *"sth_klingon_house_agenda_recent"* is set
- **Any one of:**
  - **For any subject where:**
    - Is Loyal Great House Country: **yes**
    - **Not:** Country flag *"house_defeated"* is set
  - **For any subject where:**
    - Is Disloyal Great House Country: **yes**
    - **Not:** Country flag *"klingon_forced_peace"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **55:**
    - **Modifier:**
      - `factor = 0`
      - **None of the following:**
        - **For any subject where:**
          - Is Loyal Great House Country: **yes**
          - **Not:** Country flag *"house_defeated"* is set
    - **Random Subject:**
      - **Where:**
        - Is Loyal Great House Country: **yes**
        - **Not:** Country flag *"house_defeated"* is set
      - Remember this as target *"houseAgendaSource"*
    - **If the following is true:**
      - Target "houseAgendaSource" exists
    - **Then do:**
      - Set country flag *"sth_klingon_house_agenda_recent"* (1800 days)
      - Trigger event [STH_klingon_mechanics_new.179](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.179.md)
  - **45:**
    - **Modifier:**
      - `factor = 0`
      - **None of the following:**
        - **For any subject where:**
          - Is Disloyal Great House Country: **yes**
          - **Not:** Country flag *"klingon_forced_peace"* is set
    - **Random Subject:**
      - **Where:**
        - Is Disloyal Great House Country: **yes**
        - **Not:** Country flag *"klingon_forced_peace"* is set
      - Remember this as target *"houseAgendaSource"*
    - **If the following is true:**
      - Target "houseAgendaSource" exists
    - **Then do:**
      - Set country flag *"sth_klingon_house_agenda_recent"* (1800 days)
      - Trigger event [STH_klingon_mechanics_new.180](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.180.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [A House Offers Its Strength](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.179.md) (`STH_klingon_mechanics_new.179`) - from the event's own effects (not a specific option)
- [A House Presses Its Claim](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.180.md) (`STH_klingon_mechanics_new.180`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.178`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.178.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.178`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.178.md) <- **this event**
- depth 1: [A House Offers Its Strength](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.179.md) (`STH_klingon_mechanics_new.179`)
- depth 1: [A House Presses Its Claim](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.180.md) (`STH_klingon_mechanics_new.180`)

## Flags set by this event

`sth_klingon_house_agenda_recent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
