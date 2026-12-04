# The Treachery of the \[From.Owner.GetName\]

- **Type:** Event
- **ID:** `first_contact.322`
- **Listed in:** [Events > first_contact](https://www.stnewhorizons.org/ai/events/groups/first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.322](https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.322)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `first_contact` (faction: generic, category: misc, 16 events)
- **Title:** The Treachery of the \[From.Owner.GetName\] (text key `first_contact.322.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fc_bad` ([image](https://www.stnewhorizons.org/pictures/first_contact_war.webp))
- **Source file:** `first_contact_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

While some were worried at the incursion of unknown alien vessels into our space, it was not clear until now just how much of a threat the \[From.Owner.GetName\] posed. It seems they landed a covert team on a remote part of \[abduction_planet.GetName\] and seized living \[This.Owner.GetSpeciesName\] hostages, escaping into the depths of space before we could mount a rescue party. We can only imagine what tortures they will suffer at the hands of their captors.

**Condition** (this text is used if):

- Target "abduction planet" exists
- **The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 4

While some were worried at the incursion of unknown alien vessels into our space, it was not clear until now just how much of a threat the \[From.Owner.GetName\] posed. It seems they sent a covert force to intercept one of our cargo vessels in the \[abduction_system.GetName\] system, seizing the ship and escaping into the depths of space before we could mount a rescue party. We can only imagine what tortures the crew will suffer at the hands of their captors.

**Condition** (this text is used if):

- **Not:** Target "abduction planet" exists
- **The owner:**
  - Is not a Gestalt Consciousness

## Description variant 3 of 4

We had assessed allowing unknown aliens into our space to be a risk - an assessment which has proven correct. It seems the \[From.Owner.GetName\] landed a covert team on a remote part of \[abduction_planet.GetName\] and seized several \[This.Owner.GetSpeciesName\] drones, along with some of our hardware, escaping into the depths of space before we could send a party to destroy them. We can only hope they will be unable to find out much of value from what they have taken.

**Condition** (this text is used if):

- Target "abduction planet" exists
- **The owner:**
  - Is a Gestalt Consciousness

## Description variant 4 of 4

We had assessed allowing unknown aliens into our space to be a risk - an assessment which has proven correct. It seems the \[From.Owner.GetName\] sent a covert force to intercept one of our logistics vessels in the \[abduction_system.GetName\] system, seizing the ship and escaping into the depths of space before we could send a party to destroy them. We can only hope they will be unable to find out much of value from what they have taken.

**Condition** (this text is used if):

- **Not:** Target "abduction planet" exists
- **The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. Worrying.

## Option 1 of 1: Worrying.

Button text key: `WORRYING`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
