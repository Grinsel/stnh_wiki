# Hacking Detected

- **Type:** Event
- **ID:** `first_contact.206`
- **Listed in:** [Events > first_contact](https://www.stnewhorizons.org/ai/events/groups/first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.206](https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.206)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `first_contact` (faction: generic, category: misc, 16 events)
- **Title:** Hacking Detected (text key `first_contact.206.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_controlTakeOver` ([image](https://www.stnewhorizons.org/pictures/controlTakeOver.webp))
- **Source file:** `first_contact_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Our team in charge of researching the \[From.Owner.GetName\] report alarming news: an attempt by them to hack into our computer systems has been detected! Unfortunately, it seems that they gained access to a considerable amount of sensitive information before we were able to shut off their access. This unfriendly act has left many within the \[Root.Owner.GetName\] deeply worried at the threat the \[From.Owner.GetName\] may pose.

**Condition** (this text is used if):

- **The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 3

Our drones in charge of researching the \[From.Owner.GetName\] report alarming news: an attempt by them to hack into our computer systems has been detected! Unfortunately, it seems that they gained access to a considerable amount of sensitive information before we were able to shut off their access. We should be watchful of them, and be wary of any future moves they may make that could be detrimental to the \[This.Owner.GetGovernmentName\].

**Condition** (this text is used if):

- **The owner:**
  - Is a Hive Mind

## Description variant 3 of 3

Our drones in charge of researching the \[From.Owner.GetName\] report alarming news: an attempt by them to hack into our systems has been detected! Unfortunately, it seems that they gained access to a considerable amount of sensitive information before we were able to shut off their access. This occurrence has prompted us to update our defense protocols and mobile systems' firmware - and to upgrade our threat rating of the \[From.Owner.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Is a Machine Empire

## Options (1)

1. We will have to be watchful of them.

## Option 1 of 1: We will have to be watchful of them.

Button text key: `first_contact.206.A`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
