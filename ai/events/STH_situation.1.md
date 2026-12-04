# Free the Jem'Hadar

- **Type:** Event
- **ID:** `STH_situation.1`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.1](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Free the Jem'Hadar (text key `STH_situation.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_jemHadarWithdrawal` ([image](https://www.stnewhorizons.org/pictures/jemHadarWithdrawal.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Our leading scientific minds have seen our pressing situation with the Jem'Hadar population and the shortage of Ketracel White as a motivator to find a method of removing their addiction to this substance and preventing the devastating effects of Ketracel White withdrawel from impacting those who live inside our borders.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"the_dominion"* is set

## Options (2)

1. Research Ketracel White Cure.
2. Abandon the attempt.

## Option 1 of 2: Research Ketracel White Cure.

Button text key: `STH_situation.1.a`

### Requires

The option can only be picked if:

- Has Cordrazine: Amount: more than 40

### Effects

- Gain Cordrazine -40
- **Enable special project:**
  - Name: Free the Jem'Hadar
  - Owner: Root
  - Location: Root.Capital Scope

## Option 2 of 2: Abandon the attempt.

Button text key: `STH_situation.1.b`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
