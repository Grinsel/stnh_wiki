# Second Contact Mission Failed

- **Type:** Event
- **ID:** `STH_militaryship.204`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.204](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.204)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Second Contact Mission Failed (text key `STH_militaryship.204.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_second_contact` ([image](https://www.stnewhorizons.org/pictures/second_contact.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Failing to complete the Second Contact mission has not gone unnoticed and has deprived us of an opportunity to further our diplomatic relations and set up an on going line of communications.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"second_contact_country"* is set
  - Remember this as target *"second_contact_country"*
  - Remove country flag *"second_contact_country"*
  - Apply opinion modifier *"opinion_bad_second_contact"* towards The root scope
  - **Add Trust:**
    - `amount = -20`
    - Who: Root
  - Apply opinion modifier *"opinion_insult"* towards The root scope

## Options (1)

1. Bad News.

## Option 1 of 1: Bad News.

Button text key: `sth_bad_news`

### Effects

- Remove country flag *"second_contact_cooldown"*
- Apply opinion modifier *"opinion_bad_second_contact"* towards Target "second contact country"
- **Pick a random country:**
  - **Where:**
    - Country flag *"second_contact_country"* is set
  - Remove country flag *"second_contact_country"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
