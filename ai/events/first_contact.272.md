# Violence at First Contact

- **Type:** Event
- **ID:** `first_contact.272`
- **Listed in:** [Events > first_contact](https://www.stnewhorizons.org/ai/events/groups/first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.272](https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.272)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `first_contact` (faction: generic, category: misc, 16 events)
- **Title:** Violence at First Contact (text key `first_contact.272.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `first_contact_events.txt`

## Description

A vessel we had sent to investigate the \[From.Owner.GetName\] was destroyed in a violent assault by their forces. It is unclear whether they sought to capture our vessel, or whether they simply sought to give us the message to keep away from their territory.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Become hostile towards The source -> The owner

## Options (1)

1. Worrying.

## Option 1 of 1: Worrying.

Button text: Worrying. (key `WORRYING`)

This button text is used if:

- Is not Militarist
- Is Pacifist OR Is not Xenophobe

### Effects

- **If the following is true:**
  - **The source:**
    - First contact flag *"fleets_sent_mia"* is set
- **Then do:**
  - *Our other fleets in what appears to be their territory have sought safety by engaging emergency FTL.*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
