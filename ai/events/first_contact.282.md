# A Close Shave

- **Type:** Event
- **ID:** `first_contact.282`
- **Listed in:** [Events > first_contact](https://www.stnewhorizons.org/ai/events/groups/first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.282](https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.282)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `first_contact` (faction: generic, category: misc, 16 events)
- **Title:** A Close Shave (text key `first_contact.282.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fc_bad` ([image](https://www.stnewhorizons.org/pictures/first_contact_war.webp))
- **Source file:** `first_contact_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[ship_to_seize.GetName\], our vessel we had sent to investigate the \[From.Owner.GetName\], narrowly escaped a vicious attack by their forces. It seems they had thought to seize our ship to interrogate our crew, probably with the aim of swinging further hostilities against us in their favor. Thankfully, the \[ship_to_seize.GetName\] managed to engage emergency FTL before it was too late.

**Condition** (this text is used if):

- **The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

The \[ship_to_seize.GetName\], our vessel we had sent to investigate the \[From.Owner.GetName\], narrowly escaped a vicious attack by their forces. It seems they had thought to seize our ship and steal our technologies, probably with the aim of swinging further hostilities against us in their favor. Thankfully, the \[ship_to_seize.GetName\] managed to engage emergency FTL before it was too late.

**Condition** (this text is used if):

- **The owner:**
  - Is a Gestalt Consciousness

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Become hostile towards The source -> The owner

## Options (1)

1. Worrying.

## Option 1 of 1: Worrying.

Button text key: `WORRYING`

### Effects

- **If the following is true:**
  - **The source:**
    - First contact flag *"fleets_sent_mia"* is set
- **Then do:**
  - *Our other fleets in what appears to be their territory have sought safety by engaging emergency FTL.*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
