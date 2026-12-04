# Through the Looking Glass

- **Type:** Event
- **ID:** `utopia.2657`
- **Listed in:** [Events > utopia](https://www.stnewhorizons.org/ai/events/groups/utopia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2657](https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2657)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `utopia` (faction: generic, category: misc, 102 events)
- **Title:** Through the Looking Glass (text key `utopia.2657.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_shroudwalker_enclave` ([image](https://www.stnewhorizons.org/pictures/shroudwalker_enclave.webp))
- **Source file:** `utopia_on_action_events.txt`

## Description

While we have yet to actually pierce the veil, we can feel it getting thinner and thinner under the pressure of our combined minds. Yet, on the other side, our efforts to enter the Shroud have not gone unnoticed. Something watches us.

Its presence radiates phenomenal power and unfathomable purpose. It seeps through the cracks of our psyche.

It barely notices us. It watches us like we would a drop of condensation on a porthole. It might let us in, if only we could reach its inscrutable mind.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"form_covenant_flag"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"form_covenant_flag"*

## Options (2)

1. We will venture in alone.
2. This was a terrible idea! We must be more careful.

## Option 1 of 2: We will venture in alone.

Button text key: `utopia.2657.b`

## Option 2 of 2: This was a terrible idea! We must be more careful.

Button text key: `utopia.2657.c`

## Flags set by this event

`form_covenant_flag`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
